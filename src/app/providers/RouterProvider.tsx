import { useState } from "react";
import { RouterProvider as ReactRouterProvider } from "react-router-dom";

type AppRouter = Parameters<typeof ReactRouterProvider>[0]["router"];

/** Роутер создаётся один раз; у сайта и админки — свои (разные бандлы). */
export function RouterProvider({ create }: { create: () => AppRouter }) {
  const [router] = useState(create);
  return <ReactRouterProvider router={router} />;
}
