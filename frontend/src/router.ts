import { createBrowserRouter, redirect, type RouteObject } from "react-router";
import LoadScreen from "./components/LoadScreen";
import { route as AuthRoutes } from "./features/auth/route.ts";
import { route as PosterHallLayoutRoute } from "./layouts/posterHall/route.ts";
import { route as SidebarLayoutRoute } from "./layouts/sidebar/route.ts";
import { route as BookingsRoute } from "./features/bookings/route.ts";
import { route as CreateRoute } from "./features/create/route.ts";
import { route as GridRoutes } from "./features/grid/route.ts";
import { route as DetailRoutes } from "./features/details/route.ts";

// source: https://tanstack.com/query/v4/docs/framework/react/examples/react-router?path=examples%2Freact%2Freact-router%2Fsrc%2Froutes%2Froot.jsx&panel=code
export const routes: RouteObject[] = [
  {
    path: "/",
    HydrateFallback: LoadScreen,
    children: [
      {
        index: true,
        loader: () => {
          throw redirect("/bookings");
        },
      },
      PosterHallLayoutRoute(AuthRoutes),
      SidebarLayoutRoute([
        PosterHallLayoutRoute([CreateRoute]),
        BookingsRoute,
        ...GridRoutes,
        ...DetailRoutes,
      ]),
    ],
  },
];

export default function router() {
  return createBrowserRouter(routes);
}
