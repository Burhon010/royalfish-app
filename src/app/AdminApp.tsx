import { AppProviders, RouterProvider } from "./providers";
import { createAdminRouter } from "./router/admin";

/** Панель управления /admin. */
export function AdminApp() {
  return (
    <AppProviders>
      <RouterProvider create={createAdminRouter} />
    </AppProviders>
  );
}
