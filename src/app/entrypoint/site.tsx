import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "../routes/RouterProvider";
import { createSiteRouter } from "../routes/site-routes";
import "../styles/index.css";
import "../styles/partner.css";

/* Точка входа сайта royalfish.tj (index.html). */
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider create={createSiteRouter} />
  </StrictMode>,
);
