import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  createSlide,
  deleteSlide,
  fetchAdminSlides,
  moveSlide,
  replaceSlideImage,
  setSlideActive,
  type AdminPromoSlide,
} from "@/entities/promo-slide";
import { isUnauthorized } from "@/shared/api";
import { useNotify } from "@/shared/lib/toast";
import { optimizeCloudinaryUrl } from "@/shared/lib/images";

const BUSY = "Подождите, предыдущее действие ещё выполняется…";

/** Слайды рекламы на главной: добавление, показ/скрытие, порядок, замена фото, удаление. */
export function PromoManager({ toast }: { toast: React.ReactNode }) {
  const notify = useNotify();
  const [slides, setSlides] = useState<AdminPromoSlide[] | null>(null);
  const [loadError, setLoadError] = useState(false);
  // блокирует одновременные операции, чтобы быстрые повторные клики не создавали гонку запросов
  const [busy, setBusy] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [addError, setAddError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchAdminSlides()
      .then(setSlides)
      .catch((err) => !isUnauthorized(err) && setLoadError(true));
  }, []);

  const run = async (fn: () => Promise<void>, errorFallback: string) => {
    if (busy) return notify(BUSY, true);
    setBusy(true);
    try {
      await fn();
    } catch (err) {
      notify(err instanceof Error ? err.message : errorFallback, true);
    } finally {
      setBusy(false);
    }
  };

  const add = async (e: FormEvent) => {
    e.preventDefault();
    setAddError(null);
    if (busy) return setAddError(BUSY);
    if (!file) return setAddError("Выберите изображение.");
    setBusy(true);
    try {
      const created = await createSlide(file, title);
      setSlides((s) => [...(s ?? []), created]);
      setFile(null);
      setTitle("");
      if (fileRef.current) fileRef.current.value = "";
      notify("Слайд добавлен");
    } catch (err) {
      setAddError(err instanceof Error ? err.message : "Не удалось добавить слайд.");
    } finally {
      setBusy(false);
    }
  };

  const replaceIn = (updated: AdminPromoSlide) => setSlides((s) => (s ?? []).map((x) => (x.id === updated.id ? updated : x)));

  return (
    <>
      <p className="admin-hint">
        Слайды показываются на главной странице сайта под заголовком, сменяют друг друга автоматически каждые 3 секунды. Выключенные слайды на сайте
        не отображаются, но остаются здесь — можно включить обратно в любой момент.
      </p>
      {toast}

      <div className="promo-add-card">
        <h3>Добавить слайд</h3>
        <form className="promo-add-form" onSubmit={add}>
          <label className="field promo-add-field">
            <span className="field-label">Изображение (JPG, PNG или WEBP, до 4 МБ)</span>
            <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" required onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
          </label>
          <label className="field promo-add-field">
            <span className="field-label">
              Подпись на слайде <em>(необязательно)</em>
            </span>
            <input type="text" maxLength={200} placeholder="например: Скидка 15% на креветки" value={title} onChange={(e) => setTitle(e.target.value)} />
          </label>
          <button type="submit" className="btn-primary" disabled={busy}>
            {busy && file ? "Загружаем…" : "Добавить слайд"}
          </button>
        </form>
        <p className="form-error" hidden={!addError}>
          {addError}
        </p>
      </div>

      <div className={`promo-list${busy ? " is-busy" : ""}`}>
        {loadError && <p className="list-status">Не удалось загрузить слайды. Обновите страницу.</p>}
        {!loadError && slides === null && <p className="list-status">Загружаем слайды…</p>}
        {slides && !slides.length && <p className="list-status">Слайдов пока нет. Добавьте первый выше — на сайте блок появится сразу после этого.</p>}
        {slides?.map((slide, i) => (
          <div key={slide.id} className={`promo-row${slide.isActive ? "" : " promo-row--inactive"}`}>
            <div className="promo-row-media">
              <img src={optimizeCloudinaryUrl(slide.image, 200)} alt="" />
            </div>
            <div className="promo-row-body">
              <p className="promo-row-title">{slide.title || <span className="promo-row-title--empty">без подписи</span>}</p>
              <label className="promo-toggle">
                <input
                  type="checkbox"
                  checked={slide.isActive}
                  onChange={(e) => {
                    const next = e.target.checked;
                    run(async () => {
                      const updated = await setSlideActive(slide.id, next);
                      replaceIn(updated);
                      notify(updated.isActive ? "Слайд включён" : "Слайд скрыт с сайта");
                    }, "Не удалось изменить слайд.");
                  }}
                />
                <span>{slide.isActive ? "Показывается на сайте" : "Скрыт"}</span>
              </label>
            </div>
            <div className="promo-row-actions">
              <button
                type="button"
                className="icon-btn move-up"
                title="Сдвинуть вверх"
                disabled={i === 0}
                onClick={() => run(async () => setSlides(await moveSlide(slide.id, "up")), "Не удалось изменить порядок.")}
              >
                &uarr;
              </button>
              <button
                type="button"
                className="icon-btn move-down"
                title="Сдвинуть вниз"
                disabled={i === slides.length - 1}
                onClick={() => run(async () => setSlides(await moveSlide(slide.id, "down")), "Не удалось изменить порядок.")}
              >
                &darr;
              </button>
              <label className="icon-btn replace-btn" title="Заменить фото">
                &#128247;
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  hidden
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    e.target.value = "";
                    if (!f) return;
                    run(async () => {
                      notify("Загружаем новое фото…");
                      replaceIn(await replaceSlideImage(slide.id, f));
                      notify("Фото заменено");
                    }, "Не удалось заменить фото.");
                  }}
                />
              </label>
              <button
                type="button"
                className="icon-btn danger delete-btn"
                title="Удалить"
                onClick={() => {
                  if (!window.confirm("Удалить этот слайд? Отменить будет нельзя.")) return;
                  run(async () => {
                    await deleteSlide(slide.id);
                    setSlides((s) => (s ?? []).filter((x) => x.id !== slide.id));
                    notify("Слайд удалён");
                  }, "Не удалось удалить слайд.");
                }}
              >
                &times;
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
