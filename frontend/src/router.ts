import { createBrowserRouter, redirect, type RouteObject } from "react-router";
import LoadScreen from "./components/LoadScreen";
import { route as SignInRoute } from "./features/auth/route.ts";
import { route as PosterHallLayoutRoute } from "./layouts/posterHall/route.ts";
import { route as SidebarLayoutRoute } from "./layouts/sidebar/route.ts";
import { route as BookingsRoute } from "./features/bookings/route.ts";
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
      PosterHallLayoutRoute([SignInRoute]),
      SidebarLayoutRoute([BookingsRoute, ...GridRoutes, ...DetailRoutes]),
    ],
  },

  // {
  //   // provide the child routes filters and lookups
  //   path: "/",
  //   element: <FiltersLayout />,
  //   children: [
  //     {
  //       path: "bookings",
  //       children: [
  //         { index: true, loader: bookingsLoader, Component: Bookings },
  //         { path: "new", Component: BookingNew },
  //         { path: ":id", loader: bookingLoader, Component: BookingPage },
  //       ],
  //     },
];

export default function router() {
  return createBrowserRouter(routes);
}
