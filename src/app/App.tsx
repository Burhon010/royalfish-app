import { AppProviders, RouterProvider } from "./providers";
import { createSiteRouter } from "./router";

/** Сайт royalfish.tj. */
export function App() {
  return (
    <AppProviders>
      <RouterProvider create={createSiteRouter} />
    </AppProviders>
  );
}
