import { adminApi } from "@/shared/api";
import type { RetailOrderStatus, SiteOrder, SiteOrderDetail } from "../model/site-order";

export const fetchSiteOrders = () => adminApi.get<SiteOrder[]>("/api/admin/orders");
export const fetchSiteOrder = (id: number) => adminApi.get<SiteOrderDetail>(`/api/admin/orders/${id}`);
export const updateSiteOrderStatus = (id: number, status: RetailOrderStatus) =>
  adminApi.patch<SiteOrder>(`/api/admin/orders/${id}/status`, { status });
/** keep — нумерация продолжается; reset — следующий заказ снова №1. */
export const clearOrders = (mode: "keep" | "reset") => adminApi.post<{ deleted: number }>("/api/admin/orders/clear", { mode });
