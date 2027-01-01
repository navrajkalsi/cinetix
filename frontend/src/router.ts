import {
  createBrowserRouter,
  redirect,
  type MiddlewareFunction,
  type RouteObject,
  type ShouldRevalidateFunctionArgs,
} from "react-router";
import LoadScreen from "./components/LoadScreen.tsx";
import { route as AuthRoutes } from "./features/auth/route.ts";
import { route as PosterHallLayoutRoute } from "./layouts/posterHall/route.ts";
import { route as SidebarLayoutRoute } from "./layouts/sidebar/route.ts";
import { route as BookingsRoute } from "./features/bookings/route.ts";
import { route as CreateRoute } from "./features/create/route.ts";
import { route as AccountRoute } from "./features/account/route.ts";
import { route as GridRoutes } from "./features/grid/route.ts";
import { route as DetailRoutes } from "./features/details/route.ts";
import NavigateApp from "./NavigateApp.tsx";
import { showCreatorToast } from "./utils.ts";

const creatorRedirect: MiddlewareFunction = ({ request }) => {
  if (!router().state.initialized) return;

  const prev = router().state.location.pathname;
  const next = new URL(request.url).pathname;
  if (
    !prev.startsWith("/creator") ||
    next.startsWith("/creator") ||
    next.startsWith("/signin")
  )
    return;

  throw redirect("/creator" + next);
};

const creatorToast: MiddlewareFunction = ({ request }) => {
  if (!router().state.initialized) return;

  const prev = router().state.location.pathname;
  const next = new URL(request.url).pathname;
  if (prev.startsWith("/signin") && next.startsWith("/creator"))
    showCreatorToast();
};

// source: https://tanstack.com/query/v4/docs/framework/react/examples/react-router?path=examples%2Freact%2Freact-router%2Fsrc%2Froutes%2Froot.jsx&panel=code
export const routes: RouteObject[] = [
  {
    path: "/",
    middleware: [creatorRedirect, creatorToast],
    HydrateFallback: LoadScreen,
    Component: NavigateApp,
    shouldRevalidate: ({
      defaultShouldRevalidate,
      currentUrl,
      nextUrl,
    }: ShouldRevalidateFunctionArgs) =>
      defaultShouldRevalidate || currentUrl !== nextUrl,
    children: [
      {
        index: true,
        loader: () => {
          throw redirect("/bookings");
        },
      },
      PosterHallLayoutRoute(AuthRoutes),
      SidebarLayoutRoute([
        PosterHallLayoutRoute([CreateRoute, AccountRoute]),
        BookingsRoute,
        ...GridRoutes,
        ...DetailRoutes,
      ]),
      {
        path: "creator",
        children: [
          {
            index: true,
            loader: () => {
              throw redirect("/creator/bookings");
            },
          },
          SidebarLayoutRoute([BookingsRoute, ...GridRoutes, ...DetailRoutes]),
        ],
      },
    ],
  },
];

let instance: ReturnType<typeof createBrowserRouter> | undefined;

export default function router() {
  return (instance ??= createBrowserRouter(routes));
}
