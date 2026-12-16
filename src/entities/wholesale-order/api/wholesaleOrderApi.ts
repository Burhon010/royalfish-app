import { adminApi, partnerApi } from "@/shared/api";
import type { WholesaleOrder } from "../model/wholesale-order";

export const fetchPartnerOrders = () => partnerApi.get<WholesaleOrder[]>("/api/partners/orders");

export const createPartnerOrder = (items: { productId: number; blocks: number }[], comment: string) =>
  partnerApi.post<WholesaleOrder>("/api/partners/orders", { items, comment });

export const fetchAdminWholesaleOrder = (id: number) => adminApi.get<WholesaleOrder>(`/api/admin/wholesale-orders/${id}`);

export const fetchAdminWholesaleOrders = () =>
  adminApi.get<WholesaleOrder[]>("/api/admin/wholesale-orders").catch((e) => {
    if (e?.status === 401) throw e;
    return [] as WholesaleOrder[];
  });

export const updateAdminWholesaleOrder = (id: number, body: { status: string }) =>
  adminApi.patch<WholesaleOrder>(`/api/admin/wholesale-orders/${id}`, body);
