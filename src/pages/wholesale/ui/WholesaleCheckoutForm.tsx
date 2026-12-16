import type { CartItem } from "@/entities/cart";
import type { Order } from "@/entities/order";
import { formatMoney } from "@/shared/lib/format";
import { Button } from "@/shared/ui/button";
import { Field, FieldLabel } from "@/shared/ui/field";
import { useWholesaleCheckout, type WholesaleCheckoutValues } from "../model/useWholesaleCheckout";

interface Props {
  items: CartItem[];
  total: number;
  onSuccess: (order: Order) => void;
}

export function WholesaleCheckoutForm({ items, total, onSuccess }: Props) {
  const { values, setField, error, submitting, submit } = useWholesaleCheckout({ items, onSuccess });
  const bind = (key: keyof WholesaleCheckoutValues) => ({
    value: values[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setField(key, e.target.value),
  });

  return (
    <form className="checkout-form" noValidate onSubmit={submit}>
      <div className="hp-field" aria-hidden="true">
        <label htmlFor="checkoutWebsite">Сайт компании</label>
        <input type="text" id="checkoutWebsite" name="website" tabIndex={-1} autoComplete="off" {...bind("website")} />
      </div>
      <Field label="Название ресторана / компании" hint="required" type="text" maxLength={150} autoComplete="organization" required {...bind("company")} />
      <Field label="Контактное лицо" hint="required" type="text" maxLength={120} autoComplete="name" required {...bind("name")} />
      <Field label="Телефон" hint="required" type="tel" maxLength={40} autoComplete="tel" placeholder="+992 __ ___ __ __" required {...bind("phone")} />
      <Field label="Адрес доставки" hint="required" type="text" maxLength={300} autoComplete="street-address" placeholder="улица, дом" required {...bind("address")} />
      <label className="field">
        <FieldLabel label="Комментарий" hint="optional" />
        <textarea maxLength={500} rows={3} {...bind("comment")} />
      </label>

      <div className="checkout-summary">
        <div className="cart-total-row">
          <span>Итого к оплате</span>
          <span>{formatMoney(total)}</span>
        </div>
      </div>

      <p className="form-error" hidden={!error}>
        {error}
      </p>

      <Button type="submit" className="checkout-submit" disabled={submitting}>
        {submitting ? "Отправляем…" : "Отправить заявку"}
      </Button>
    </form>
  );
}
