import { AboutSection } from "./AboutSection";
import { CartDrawer } from "./CartDrawer";
import { CatalogSection } from "./CatalogSection";
import { ContactInfo } from "@/widgets/contact-info";
import { Footer } from "@/widgets/footer";
import { Header } from "@/widgets/header";
import { HomeHero } from "./HomeHero";
import { PromoSlider } from "./PromoSlider";
import { CartProvider } from "@/entities/cart";
import { useDocumentTitle } from "@/shared/lib/document";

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
