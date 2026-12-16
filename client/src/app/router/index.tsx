import { createBrowserRouter } from "react-router-dom";
import { routes } from "./routes";

/** Сайт: витрина, опт, кабинет ресторана, печать. */
export const createSiteRouter = () => createBrowserRouter(routes);
