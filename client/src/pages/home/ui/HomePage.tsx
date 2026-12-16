import { AboutSection } from "@/widgets/about-section";
import { CartDrawer } from "@/widgets/cart-drawer";
import { CatalogSection } from "@/widgets/catalog";
import { ContactInfo } from "@/widgets/contact-info";
import { Footer } from "@/widgets/footer";
import { Header } from "@/widgets/header";
import { HomeHero } from "@/widgets/home-hero";
import { PromoSlider } from "@/widgets/promo-slider";
import { CartProvider } from "@/entities/cart";
import { useDocumentTitle } from "@/shared/lib/hooks";

export function HomePage() {
  useDocumentTitle("Royal Fish — охлаждённая рыба и морские деликатесы в Душанбе");
  return (
    <CartProvider storageKey="royalfish_cart_v1" maxQuantity={99}>
      <a className="skip-link" href="#catalog">
        Перейти к каталогу
      </a>
      <Header />
      <main>
        <HomeHero banner={<PromoSlider />} />
        <CatalogSection />
        <AboutSection />
        <ContactInfo />
      </main>
      <Footer />
      <CartDrawer />
    </CartProvider>
  );
}
