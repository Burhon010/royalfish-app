import { useState, type FormEvent } from "react";
import type { CartItem } from "@/entities/cart";
import { createOrder, type Order } from "@/entities/order";
import { MIN_ORDER_TOTAL } from "@/shared/config/constants";
import { buildAddress, type AddressParts } from "../lib/buildAddress";

export interface CheckoutValues extends AddressParts {
  name: string;
  phone: string;
  comment: string;
  website: string; // honeypot
}

const EMPTY: CheckoutValues = {
  name: "",
  phone: "",
  street: "",
  entrance: "",
  intercom: "",
  floor: "",
  apartment: "",
  comment: "",
  website: "",
};

interface Options {
  items: CartItem[];
  total: number;
  onSuccess: (order: Order) => void;
}

export function useCheckoutForm({ items, total, onSuccess }: Options) {
  const [values, setValues] = useState<CheckoutValues>(EMPTY);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const setField = (key: keyof CheckoutValues) => (value: string) => setValues((v) => ({ ...v, [key]: value }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const payload = {
      customerName: values.name.trim(),
      customerPhone: values.phone.trim(),
      customerAddress: buildAddress(values),
      comment: values.comment.trim(),
      items: items.map(({ productId, quantity }) => ({ productId, quantity })),
      website: values.website,
    };

    if (total < MIN_ORDER_TOTAL) return setError(`Минимальная сумма заказа — ${MIN_ORDER_TOTAL} сомони.`);
    if (!payload.customerName || !payload.customerPhone || !payload.customerAddress)
      return setError("Укажите имя, номер телефона и адрес доставки.");
    if (!payload.items.length) return setError("Корзина пуста.");

    setSubmitting(true);
    try {
      const order = await createOrder(payload);
      setValues(EMPTY);
      onSuccess(order);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось оформить заказ.");
    } finally {
      setSubmitting(false);
    }
  };

  return { values, setField, error, submitting, submit };
}
