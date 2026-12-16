import { blocksWord, formatAmount } from "@/shared/lib/format";
import { unitPrice, type WholesaleOrder } from "../model/wholesale-order";

/** Таблица позиций оптового заказа (+ подтверждённое сотрудником количество). */
export function OrderItemsTable({ order }: { order: WholesaleOrder }) {
  const t = order.totals;
  const showConf = t.hasConfirmed;

  return (
    <>
      <div className="p-table-wrap">
        <table className={`p-table p-table--cards p-table--order${showConf ? " has-conf" : ""}`}>
          <thead>
            <tr>
              <th>Товар</th>
              <th>Заказано блоков</th>
              <th>Штук</th>
              <th>Цена/блок</th>
              <th>Цена/шт.</th>
              <th>Сумма</th>
              {showConf && <th>Подтверждено блоков</th>}
            </tr>
          </thead>
          <tbody>
            {order.items.map((it) => (
              <tr key={it.id}>
                <td className="c-name">{it.productName}</td>
                <td className="num c-blocks" data-label="Блоков">{it.orderedBlocks}</td>
                <td className="num c-units" data-label="Штук">{it.orderedUnits}</td>
                <td className="num c-price" data-label="Цена за блок">{formatAmount(it.pricePerBlock)}</td>
                <td className="num c-uprice" data-label="Цена за штуку">{formatAmount(unitPrice(it.pricePerBlock, it.unitsPerBlock))}</td>
                <td className="num c-sum">{formatAmount(it.orderedSubtotal)}</td>
                {showConf && (
                  <td className="num c-conf" data-label="Подтверждено блоков">
                    {it.confirmedBlocks === null ? "—" : it.confirmedBlocks}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td className="f-label">
                Всего
                <span className="f-mobile">
                  {" "}
                  · {t.orderedBlocks} {blocksWord(t.orderedBlocks)} · {t.orderedUnits} шт.
                </span>
              </td>
              <td className="num f-hide">{t.orderedBlocks}</td>
              <td className="num f-hide">{t.orderedUnits}</td>
              <td className="f-hide" />
              <td className="f-hide" />
              <td className="num f-sum">{formatAmount(t.orderedTotal)}</td>
              {showConf && <td className="num f-hide">{t.confirmedBlocks}</td>}
            </tr>
          </tfoot>
        </table>
      </div>
      {showConf && (
        <div className="p-note">
          Подтверждено сотрудником:{" "}
          <b>
            {t.confirmedBlocks} {blocksWord(t.confirmedBlocks)} · {t.confirmedUnits} шт. · {formatAmount(t.confirmedTotal)} сомони
          </b>
        </div>
      )}
    </>
  );
}
