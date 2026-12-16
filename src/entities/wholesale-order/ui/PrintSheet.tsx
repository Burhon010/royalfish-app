import { blocksWord, formatAmount, formatDate } from "@/shared/lib/format";
import { ORDER_STATUS, type WholesaleOrder } from "../model/wholesale-order";

/** Печатный бланк оптового заказа (A4). */
export function OrderPrintSheet({ order: o }: { order: WholesaleOrder }) {
  const t = o.totals;
  const showConf = t.hasConfirmed;
  return (
    <>
      <div className="print-head">
        <div className="print-brand">
          ROYAL FISH<small>royalfish.tj · Душанбе</small>
        </div>
        <div className="print-title">
          Оптовый заказ<small>№{o.number}</small>
        </div>
      </div>
      <div className="print-meta">
        <div>
          <b>Ресторан:</b> {o.restaurantName}
        </div>
        <div>
          <b>Телефон:</b> {o.restaurantPhone}
        </div>
        <div>
          <b>Адрес:</b> {o.restaurantAddress}
        </div>
        <div>
          <b>Дата:</b> {formatDate(o.createdAt)}
        </div>
      </div>
      <table className="print-table">
        <thead>
          <tr>
            <th>Товар</th>
            <th>Блоков</th>
            <th>Штук</th>
            <th>Цена/блок</th>
            <th>Сумма</th>
            {showConf && <th>Подтв. блоков</th>}
          </tr>
        </thead>
        <tbody>
          {o.items.map((it) => (
            <tr key={it.id}>
              <td>{it.productName}</td>
              <td>{it.orderedBlocks}</td>
              <td>{it.orderedUnits}</td>
              <td>{formatAmount(it.pricePerBlock)}</td>
              <td>{formatAmount(it.orderedSubtotal)}</td>
              {showConf && <td>{it.confirmedBlocks === null ? "—" : it.confirmedBlocks}</td>}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="print-totals">
        <div>
          Всего блоков: <b>{t.orderedBlocks}</b>
        </div>
        <div>
          Всего штук: <b>{t.orderedUnits}</b>
        </div>
        <div className="grand">Общая сумма: {formatAmount(t.orderedTotal)} сомони</div>
        {showConf && (
          <div>
            Подтверждено:{" "}
            <b>
              {t.confirmedBlocks} {blocksWord(t.confirmedBlocks)} · {t.confirmedUnits} шт. · {formatAmount(t.confirmedTotal)} сомони
            </b>
          </div>
        )}
      </div>
      <div className="print-status">Статус: {ORDER_STATUS[o.status] || o.status}</div>
      {o.customerComment && (
        <div className="print-comment">
          <b>Комментарий ресторана:</b> {o.customerComment}
        </div>
      )}
      {o.adminComment && (
        <div className="print-comment">
          <b>Комментарий Royal Fish:</b> {o.adminComment}
        </div>
      )}
      <div className="print-sign">
        <div>Принял: ______________________</div>
        <div>Сотрудник: ___________________</div>
        <div>Подпись: _____________________</div>
      </div>
    </>
  );
}

/** Лист сборки для склада: только товары и количество. */
export function WarehouseSheet({ order: o }: { order: WholesaleOrder }) {
  const t = o.totals;
  const blocksTotal = t.hasConfirmed ? t.confirmedBlocks : t.orderedBlocks;
  const unitsTotal = t.hasConfirmed ? t.confirmedUnits : t.orderedUnits;
  return (
    <>
      <div className="print-head">
        <div className="print-brand">
          ROYAL FISH<small>Сборка заказа</small>
        </div>
        <div className="print-title">
          СБОРКА ЗАКАЗА<small>№{o.number}</small>
        </div>
      </div>
      <div className="print-meta">
        <div>
          <b>Ресторан:</b> {o.restaurantName}
        </div>
        <div>
          <b>Заказ №:</b> {o.number}
        </div>
        <div>
          <b>Дата:</b> {formatDate(o.createdAt)}
        </div>
      </div>
      <ul className="warehouse-list">
        {o.items.map((it) => {
          const useConf = it.confirmedBlocks !== null;
          const blocks = useConf ? it.confirmedBlocks! : it.orderedBlocks;
          return (
            <li key={it.id}>
              {it.productName} — {blocks} {blocksWord(blocks)} — {blocks * it.unitsPerBlock} шт.
              {useConf && it.confirmedBlocks !== it.orderedBlocks && (
                <>
                  {" "}
                  <small>
                    (заказано {it.orderedBlocks} {blocksWord(it.orderedBlocks)})
                  </small>
                </>
              )}
            </li>
          );
        })}
      </ul>
      <div className="print-totals">
        <div className="grand">
          Итого: {blocksTotal} {blocksWord(blocksTotal)} — {unitsTotal} шт.
        </div>
      </div>
      {o.adminComment && (
        <div className="print-comment">
          <b>Комментарий:</b> {o.adminComment}
        </div>
      )}
      <div className="print-sign">
        <div>Собрал: ______________________</div>
        <div>Проверил: ____________________</div>
      </div>
    </>
  );
}
