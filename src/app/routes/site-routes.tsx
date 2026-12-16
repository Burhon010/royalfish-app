import { createBrowserRouter, type RouteObject } from "react-router-dom";
import { HomePage } from "@/pages/home";
import { NotFoundPage } from "@/pages/not-found";
import { PartnerLoginPage } from "@/pages/partner-login";
import { PartnerRegisterPage } from "@/pages/partner-register";
import { PortalPage } from "@/pages/portal";
import { PrintOrderPage } from "@/pages/print-order";
import { WholesalePage } from "@/pages/wholesale";
import { ScrollToTop } from "./ScrollToTop";
import { paths } from "@/shared/routes";

const page = (element: React.ReactNode) => (
  <>
    <ScrollToTop />
    {element}
  </>
);

export const routes: RouteObject[] = [
  { path: paths.home, element: page(<HomePage />) },
  { path: paths.wholesale, element: page(<WholesalePage />) },
  { path: paths.partnerLogin, element: page(<PartnerLoginPage />) },
  { path: paths.partnerRegister, element: page(<PartnerRegisterPage />) },
  { path: paths.portal, element: page(<PortalPage />) },
  { path: paths.printOrder, element: <PrintOrderPage /> },
  { path: paths.notFound, element: page(<NotFoundPage />) },
];

/** Роутер сайта: витрина, опт, кабинет ресторана, печать. */
export const createSiteRouter = () => createBrowserRouter(routes);
