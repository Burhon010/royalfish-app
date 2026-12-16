import { Footer } from "@/widgets/footer";
import { Header } from "@/widgets/header";
import { PageHero } from "@/widgets/page-hero";
import { useDocumentTitle } from "@/shared/lib/document";

export function NotFoundPage() {
  useDocumentTitle("Страница не найдена — Royal Fish");
  return (
    <>
      <Header variant="inner" />
      <main>
        <PageHero
          back={{ href: "/#catalog", label: "В каталог" }}
          eyebrow="Ошибка 404"
          title="Страница не найдена"
          subtitle="Возможно, ссылка устарела. Перейдите в каталог — там всё самое свежее."
        />
      </main>
      <Footer variant="inner" />
    </>
  );
}
