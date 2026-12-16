import type { CartItem } from "@/entities/cart";
import type { Order } from "@/entities/order";
import { formatMoney } from "@/shared/lib/format";
import { Button } from "@/shared/ui/button";
import { Field, FieldLabel } from "@/shared/ui/field";
import { Icon } from "@/shared/ui/icon";
import { useCheckoutForm } from "../model/useCheckoutForm";

interface CheckoutFormProps {
  items: CartItem[];
  total: number;
  onSuccess: (order: Order) => void;
}

export function CheckoutForm({ items, total, onSuccess }: CheckoutFormProps) {
  const { values, setField, error, submitting, submit } = useCheckoutForm({ items, total, onSuccess });
  const bind = (key: keyof typeof values) => ({
    value: values[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setField(key)(e.target.value),
  });

  return (
    <form className="checkout-form" noValidate onSubmit={submit}>
      {/* honeypot: скрыто от посетителей (.hp-field), ловит ботов, заполняющих все поля */}
      <div className="hp-field" aria-hidden="true">
        <label htmlFor="checkoutWebsite">Сайт компании</label>
        <input type="text" id="checkoutWebsite" name="website" tabIndex={-1} autoComplete="off" {...bind("website")} />
      </div>

      <Field label="Имя" hint="required" type="text" maxLength={120} autoComplete="name" required {...bind("name")} />
      <Field
        label="Телефон"
        hint="required"
        type="tel"
        maxLength={40}
        autoComplete="tel"
        placeholder="+992 __ ___ __ __"
        required
        {...bind("phone")}
      />

      <div className="address-block">
        <label className="field field--address">
          <FieldLabel label="Адрес доставки" hint="required" />
          <span className="address-input-wrap">
            <Icon name="pin-sm" className="address-pin" />
            <input
              type="text"
              maxLength={200}
              autoComplete="street-address"
              placeholder="улица, дом"
              required
              {...bind("street")}
            />
          </span>
        </label>

        <div className="address-grid">
          <Field size="sm" label="Подъезд" hint="optional-short" type="text" maxLength={20} {...bind("entrance")} />
          <Field size="sm" label="Домофон" hint="optional-short" type="text" maxLength={20} {...bind("intercom")} />
          <Field size="sm" label="Этаж" hint="optional-short" type="text" maxLength={10} {...bind("floor")} />
          <Field size="sm" label="Квартира" hint="optional-short" type="text" maxLength={10} {...bind("apartment")} />
        </div>
      </div>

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
        {submitting ? "Оформляем…" : "Подтвердить заказ"}
      </Button>
    </form>
  );
}
