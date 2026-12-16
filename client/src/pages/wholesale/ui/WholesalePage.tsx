import { ContactInfo } from "@/widgets/contact-info";
import { Footer } from "@/widgets/footer";
import { Header } from "@/widgets/header";
import { PageHero } from "@/widgets/page-hero";
import { PartnerStrip } from "@/widgets/partner-strip";
import { WholesaleCatalog } from "@/widgets/wholesale-catalog";
import { WholesaleRequestDrawer } from "@/widgets/wholesale-request";
import { CartProvider } from "@/entities/cart";
import { useWholesaleProducts } from "@/entities/wholesale-product";
import { paths } from "@/shared/config/paths";
import { useDocumentTitle, useRobots } from "@/shared/lib/hooks";

export function WholesalePage() {
  useDocumentTitle("Royal Fish — оптовые поставки для ресторанов в Душанбе");
  useRobots("noindex, follow");
  const { status, products, orderableById } = useWholesaleProducts();

  return (
    // оптовая заявка — отдельная от розничной корзина (свой ключ localStorage)
    <CartProvider storageKey="royalfish_wholesale_cart_v1" maxQuantity={999}>
      <a className="skip-link" href="#catalog">
        Перейти к каталогу
      </a>
      <Header variant="inner" activeHref={paths.wholesale} partnerLink={{ href: paths.partnerLogin, label: "Кабинет партнёра" }} />
      <main>
        <PageHero
          back={{ href: "/#catalog", label: "Розничный каталог" }}
          eyebrow="Royal Fish · Оптовый отдел"
          title={
            <>
              Для ресторанов
              <br />и кафе
            </>
          }
          subtitle="Оптовые поставки охлаждённой рыбы и морепродуктов в Душанбе — отдельные цены, минимальные партии, тот же контроль качества."
        />
        <PartnerStrip />
        <WholesaleCatalog status={status} products={products} />
        <ContactInfo />
      </main>
      <Footer variant="inner" />
      <WholesaleRequestDrawer orderableById={orderableById} loaded={status === "success"} />
    </CartProvider>
  );
}
