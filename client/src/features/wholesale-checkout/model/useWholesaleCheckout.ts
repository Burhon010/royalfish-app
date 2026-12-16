import { useState, type FormEvent } from "react";
import type { CartItem } from "@/entities/cart";
import { createOrder, type Order } from "@/entities/order";

const EMPTY = { company: "", name: "", phone: "", address: "", comment: "", website: "" };
export type WholesaleCheckoutValues = typeof EMPTY;

interface Options {
  items: CartItem[];
  onSuccess: (order: Order) => void;
}

export function useWholesaleCheckout({ items, onSuccess }: Options) {
  const [values, setValues] = useState(EMPTY);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const setField = (key: keyof WholesaleCheckoutValues, value: string) => setValues((v) => ({ ...v, [key]: value }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const payload = {
      orderType: "wholesale" as const,
      companyName: values.company.trim(),
      customerName: values.name.trim(),
      customerPhone: values.phone.trim(),
      customerAddress: values.address.trim(),
      comment: values.comment.trim(),
      items: items.map(({ productId, quantity }) => ({ productId, quantity })),
      website: values.website,
    };

    if (!payload.companyName) return setError("Укажите название ресторана или компании.");
    if (!payload.customerName || !payload.customerPhone || !payload.customerAddress)
      return setError("Укажите контактное лицо, номер телефона и адрес доставки.");
    if (!payload.items.length) return setError("Заявка пуста.");

    setSubmitting(true);
    try {
      const order = await createOrder(payload);
      setValues(EMPTY);
      onSuccess(order);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось отправить заявку.");
    } finally {
      setSubmitting(false);
    }
  };

  return { values, setField, error, submitting, submit };
}
