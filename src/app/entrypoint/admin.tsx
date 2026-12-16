import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "../routes/RouterProvider";
import { createAdminRouter } from "../routes/admin-routes";
import "../styles/admin.css";

/* Точка входа панели управления /admin (admin.html). */
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider create={createAdminRouter} />
  </StrictMode>,
);
