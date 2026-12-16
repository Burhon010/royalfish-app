import { useEffect, useState, type FormEvent } from "react";
import { defaultBlockPrice, defaultUnits, updateRestaurantPrice, type RestaurantPrice } from "@/entities/restaurant";
import { isUnauthorized } from "@/shared/api";
import { formatAmount, round2 } from "@/shared/lib/format";
import { optimizeCloudinaryUrl } from "@/shared/lib/images";
import { Modal } from "@/shared/ui/modal";
import { defaultBlockFor, parseUnits } from "../model/priceMath";

interface Props {
  restaurantId: number;
  price: RestaurantPrice | null;
  onClose: () => void;
  onSaved: () => void;
}

/**
 * Условия ресторана на товар: своя оптовая цена, своя минимальная партия и скидка.
 * Меняется только этот ресторан — сам товар и другие рестораны не затрагиваются.
 */
export function RestaurantPriceEditor({ restaurantId, price: p, onClose, onSaved }: Props) {
  const [unit, setUnit] = useState("");
  const [block, setBlock] = useState("");
  const [minQty, setMinQty] = useState("");
  const [discount, setDiscount] = useState("0");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!p) return;
    const du = defaultUnits(p);
    // своя партия показывается только если она отличается от стандартной
    setMinQty(p.unitsPerBlock === du ? "" : String(p.unitsPerBlock));
    setUnit(p.ownPrice === null ? "" : String(round2(p.ownPrice / p.unitsPerBlock)));
    setBlock(p.ownPrice === null ? "" : String(p.ownPrice));
    setDiscount(String(p.discountPercent || 0));
    setError(null);
  }, [p]);

  if (!p) return null;

  const du = defaultUnits(p);
  const units = parseUnits(minQty, p);
  const defUnit = round2(defaultBlockPrice(p) / du);
  const before = block.trim() !== "" ? round2(Number(block) || 0) : defaultBlockFor(p, units);
  const computed = round2(before * (1 - (Number(discount) || 0) / 100));

  // цена за единицу и цена за блок — одна и та же индивидуальная цена в разных единицах
  const onUnit = (v: string) => {
    setUnit(v);
    setBlock(v.trim() === "" ? "" : String(round2(Number(v) * units)));
  };
  const onBlock = (v: string) => {
    setBlock(v);
    setUnit(v.trim() === "" ? "" : String(round2(Number(v) / units)));
  };
  // при смене партии цена за единицу остаётся прежней, пересчитывается цена блока
  const onMinQty = (v: string) => {
    setMinQty(v);
    if (unit.trim() !== "") setBlock(String(round2(Number(unit) * parseUnits(v, p))));
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const discNum = discount.trim() === "" ? 0 : Number(discount);
    const qty = minQty.trim() === "" || Number(minQty) === 0 ? du : Number(minQty);
    if (!Number.isInteger(qty) || qty < 1 || qty > 100000) return setError("Минимальная партия — целое число от 1.");
    if (block.trim() !== "" && !(Number(block) > 0)) return setError("Укажите цену больше нуля или оставьте поле пустым.");
    if (!Number.isFinite(discNum) || discNum < 0 || discNum > 90) return setError("Скидка должна быть от 0 до 90 %.");
    // цена, совпадающая с ценой по умолчанию, отдельно не хранится
    let blockPrice: number | null = block.trim() === "" ? null : round2(Number(block));
    if (blockPrice !== null && blockPrice === defaultBlockFor(p, qty)) blockPrice = null;

    setBusy(true);
    try {
      await updateRestaurantPrice(restaurantId, p.productId, {
        price: blockPrice,
        discountPercent: discNum,
        minQty: qty === du ? null : qty,
      });
      onSaved();
    } catch (err) {
      if (!isUnauthorized(err)) setError(err instanceof Error ? err.message : "Ошибка запроса.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal open title="Цена для ресторана" onClose={onClose} size="mid">
      <form className="pform pf-form" noValidate onSubmit={submit}>
        <div className="pf-product">
          <div className="pf-thumb">{p.image && <img src={optimizeCloudinaryUrl(p.image, 200)} alt="" />}</div>
          <div>
            <p className="pf-product-name">
              {p.name} · {p.weight}
            </p>
            <p className="pf-note">
              Стандартный блок = {du} шт. Цена по умолчанию: {formatAmount(defUnit)} смн/ед. (блок {formatAmount(defaultBlockPrice(p))}) · Сейчас для
              ресторана: {formatAmount(p.finalPrice)} сомони за блок {p.unitsPerBlock} шт.
            </p>
          </div>
        </div>
        <div className="pf-grid pf-section">
          <p className="pf-section-title">Оптовая карточка для этого ресторана</p>
          <label className="field">
            <span>
              Оптовая цена, сомони <em>(за ед.)</em>
            </span>
            <input type="number" min="0" step="0.01" placeholder={`${formatAmount(defUnit)} (по умолчанию)`} value={unit} onChange={(e) => onUnit(e.target.value)} />
          </label>
          <label className="field">
            <span>
              Минимальная партия, шт <em>(штук в блоке)</em>
            </span>
            <input type="number" min="1" step="1" placeholder="0" value={minQty} onChange={(e) => onMinQty(e.target.value)} />
          </label>
          <label className="field">
            <span>Скидка, %</span>
            <input type="number" min="0" max="90" step="1" value={discount} onChange={(e) => setDiscount(e.target.value)} />
          </label>
        </div>
        <div className="pf-section pf-restaurant">
          <p className="pf-section-title">Цена для этого ресторана</p>
          <label className="field">
            <span>
              Индивидуальная цена за блок, сомони <em>(пусто — цена по умолчанию)</em>
            </span>
            <input
              type="number"
              min="0"
              step="0.01"
              className="manage-price"
              placeholder={`${formatAmount(defaultBlockPrice(p))} (по умолчанию)`}
              value={block}
              onChange={(e) => onBlock(e.target.value)}
              autoFocus
            />
          </label>
          <div className="field">
            <span>Итоговая цена за блок</span>
            <p className="pf-computed">
              {formatAmount(computed)} сомони (блок {units} шт.)
            </p>
          </div>
        </div>
        <p className="pform-msg is-error" hidden={!error}>
          {error}
        </p>
        <div className="pf-actions">
          <button type="button" className="p-btn p-btn--ghost" onClick={onClose}>
            Отмена
          </button>
          <button type="submit" className="p-btn" disabled={busy}>
            {busy ? "Сохраняем…" : "Сохранить"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
