import { http } from "@/shared/api";
import type { CreateOrderPayload, Order } from "../model/order";

export const createOrder = (payload: CreateOrderPayload) => http.post<Order>("/api/orders", payload);
