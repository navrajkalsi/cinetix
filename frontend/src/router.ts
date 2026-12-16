import { createBrowserRouter, redirect, type RouteObject } from "react-router";
import LoadScreen from "./components/LoadScreen";
import { route as SignInRoute } from "./features/auth/route.ts";
import { route as PosterHallLayoutRoute } from "./layouts/posterHall/route.ts";
import { route as SidebarLayoutRoute } from "./layouts/sidebar/route.ts";
import { route as BookingsRoute } from "./features/bookings/route.ts";
import { route as GridRoutes } from "./features/grid/route.ts";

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
      SidebarLayoutRoute([BookingsRoute, ...GridRoutes]),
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
  //
  //     {
  //       path: "movies",
  //       children: [
  //         { index: true, element: <ListLayout entity="movies" /> },
  //         { path: ":id", loader: movieLoader, Component: Details },
  //       ],
  //     },
  //
  //     {
  //       path: "locations",
  //       children: [
  //         { index: true, element: <ListLayout entity="locations" /> },
  //         { path: ":id", loader: locationLoader, Component: Details },
  //       ],
  //     },
  //
  //     {
  //       path: "formats",
  //       children: [
  //         { index: true, element: <ListLayout entity="formats" /> },
  //         { path: ":id", loader: formatLoader, Component: Details },
  //       ],
  //     },
  //   ],
  // },
];

export default function router() {
  return createBrowserRouter(routes);
}
