import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { fetchAdminWholesaleOrder, OrderPrintSheet, WarehouseSheet, type WholesaleOrder } from "@/entities/wholesale-order";
import { useBodyClass, useRobots } from "@/shared/lib/document";

/** Печать / PDF оптового заказа и лист сборки. Только для сотрудников (?src=admin). */
export function PrintOrderPage() {
  useBodyClass("print-body", true);
  useRobots("noindex, nofollow");
  const [params] = useSearchParams();
  const id = Number(params.get("id"));
  const isAdmin = params.get("src") === "admin";
  const mode = params.get("mode"); // "print" | "warehouse"
  const warehouse = mode === "warehouse";

  const [order, setOrder] = useState<WholesaleOrder | null>(null);
  const [message, setMessage] = useState<string>(
    isAdmin ? "Загружаем…" : "Печать и PDF заказов доступны только сотрудникам Royal Fish.",
  );

  useEffect(() => {
    if (!isAdmin) return;
    fetchAdminWholesaleOrder(id)
      .then((o) => {
        document.title = `${warehouse ? "Сборка " : "Заказ "}${o.number} — Royal Fish`;
        setOrder(o);
        // сразу открываем окно печати (для PDF — принтер «Сохранить как PDF»)
        if (mode) setTimeout(() => window.print(), 400);
      })
      .catch((err: Error) => setMessage(err.message === "unauthorized" ? "Войдите в панель управления." : err.message));
  }, [id, isAdmin, mode, warehouse]);

  return (
    <>
      <div className="print-toolbar">
        <button type="button" className="p-btn" hidden={!isAdmin} onClick={() => window.print()}>
          Печать / PDF
        </button>
        <button
          type="button"
          className="p-btn p-btn--ghost"
          onClick={() => {
            window.close();
            if (!window.closed) window.history.back();
          }}
        >
          Закрыть
        </button>
        <p className="p-note" hidden={warehouse}>
          Чтобы сохранить PDF: в окне печати выберите принтер «Сохранить как PDF» (формат A4).
        </p>
      </div>
      <div className="print-sheet">
        {order ? warehouse ? <WarehouseSheet order={order} /> : <OrderPrintSheet order={order} /> : <p className="p-empty">{message}</p>}
      </div>
    </>
  );
}
