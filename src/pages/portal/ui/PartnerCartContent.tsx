import { useState, type FormEvent } from "react";
import type { PartnerProfile } from "@/entities/partner";
import type { PartnerCart } from "../model/usePartnerCart";
import type { PartnerProduct } from "../model/partner-product";
import { createPartnerOrder, unitPrice, type WholesaleOrder } from "@/entities/wholesale-order";
import { isUnauthorized } from "@/shared/api";
import { blocksWord, formatAmount, round2 } from "@/shared/lib/format";
import { Button } from "@/shared/ui/button";
import { FieldLabel } from "@/shared/ui/field";
import { QtyStepper } from "@/shared/ui/qty-stepper";

export interface PartnerCartLine {
  product: PartnerProduct;
  blocks: number;
}

export function partnerCartTotals(lines: PartnerCartLine[]) {
  let blocks = 0;
  let units = 0;
  let sum = 0;
  for (const l of lines) {
    blocks += l.blocks;
    units += l.blocks * l.product.unitsPerBlock;
    sum += l.blocks * (l.product.pricePerBlock ?? 0);
  }
  return { blocks, units, sum: round2(sum) };
}

interface Props {
  profile: PartnerProfile;
  lines: PartnerCartLine[];
  cart: PartnerCart;
  onOrdered: (order: WholesaleOrder) => void;
}

/** Содержимое окна корзины ресторана: таблица блоков и оформление заказа. */
export function PartnerCartContent({ profile, lines, cart, onOrdered }: Props) {
  const [comment, setComment] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (!lines.length) return <p className="p-empty">Корзина пуста. Добавьте товары из каталога.</p>;
  const t = partnerCartTotals(lines);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const order = await createPartnerOrder(
        cart.items.map((c) => ({ productId: c.productId, blocks: c.blocks })),
        comment.trim(),
      );
      cart.clear();
      onOrdered(order);
    } catch (err) {
      if (!isUnauthorized(err)) setError(err instanceof Error ? err.message : "Ошибка запроса.");
      setBusy(false);
    }
  };

  return (
    <>
      <div className="p-table-wrap">
        <table className="p-table p-table--cards p-table--cart">
          <thead>
            <tr>
              <th>Товар</th>
              <th>Блоков</th>
              <th>Штук</th>
              <th>Цена/блок</th>
              <th>Цена/шт.</th>
              <th>Сумма</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {lines.map(({ product: p, blocks }) => (
              <tr key={p.id}>
                <td className="c-name">
                  {p.name}
                  <br />
                  <small>{p.weight}</small>
                </td>
                <td className="c-qty">
                  <QtyStepper
                    size="sm"
                    value={blocks}
                    onDecrement={() => cart.setBlocks(p.id, blocks - 1)}
                    onIncrement={() => cart.setBlocks(p.id, blocks + 1)}
                  />
                </td>
                <td className="num c-units" data-label="Штук">{blocks * p.unitsPerBlock}</td>
                <td className="num c-price" data-label="Цена за блок">{formatAmount(p.pricePerBlock)}</td>
                <td className="num c-uprice" data-label="Цена за штуку">{formatAmount(unitPrice(p.pricePerBlock ?? 0, p.unitsPerBlock))}</td>
                <td className="num c-sum">{formatAmount(blocks * (p.pricePerBlock ?? 0))}</td>
                <td className="c-del">
                  <button type="button" className="p-close" onClick={() => cart.setBlocks(p.id, 0)} aria-label="Убрать">
                    &times;
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td className="f-label">
                Всего
                <span className="f-mobile">
                  {" "}
                  · {t.blocks} {blocksWord(t.blocks)} · {t.units} шт.
                </span>
              </td>
              <td className="num f-hide">{t.blocks}</td>
              <td className="num f-hide">{t.units}</td>
              <td className="f-hide" />
              <td className="f-hide" />
              <td className="num f-sum">{formatAmount(t.sum)}</td>
              <td className="f-hide" />
            </tr>
          </tfoot>
        </table>
      </div>
      <div className="p-note">
        Наличие товара не ограничивает заказ: сотрудник Royal Fish проверит фактическое количество и свяжется с вами, если что-то нужно уточнить.
      </div>
      <div className="p-info">
        <span>
          <b>Доставка / адрес:</b> {profile.address}
        </span>
        <span>
          <b>Телефон:</b> {profile.phone}
        </span>
      </div>
      <form className="pform" noValidate onSubmit={submit}>
        <label className="field">
          <FieldLabel label="Комментарий к заказу" hint="optional" />
          <textarea rows={3} maxLength={500} value={comment} onChange={(e) => setComment(e.target.value)} />
        </label>
        <p className="pform-msg is-error" hidden={!error}>
          {error}
        </p>
        <Button type="submit" disabled={busy}>
          {busy ? "Отправляем…" : `Оформить заказ · ${formatAmount(t.sum)} сомони`}
        </Button>
      </form>
    </>
  );
}
