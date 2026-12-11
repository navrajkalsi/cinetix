import { createBrowserRouter, type RouteObject } from "react-router";
import LoadScreen from "./components/LoadScreen";
import { route as SignInRoute } from "./features/auth/route.ts";
import { route as PosterHallLayoutRoute } from "./layouts/posterHall/route.ts";
import { route as SidebarLayoutRoute } from "./layouts/sidebar/route.ts";

// source: https://tanstack.com/query/v4/docs/framework/react/examples/react-router?path=examples%2Freact%2Freact-router%2Fsrc%2Froutes%2Froot.jsx&panel=code
export const routes: RouteObject[] = [
  {
    path: "/",
    HydrateFallback: LoadScreen,
    children: [
      PosterHallLayoutRoute([SignInRoute]),
      SidebarLayoutRoute([]),
      //
      // {
      //   // components that require sidebar, ie, that can be accessed after signin
      //   Component: SidebarLayout,
      //   loader: SidebarLayoutLoader(queryClient),
      //   children: [
      //     // redirect root to bookings
      //     {
      //       index: true,
      //       loader: () => {
      //         throw redirect("/bookings");
      //       },
      //     },
      //
      //     {
      //       path: "bookings",
      //       Component: Bookings,
      //       loader: BookingsLoader(queryClient),
      //       // { path: "new", Component: BookingNew },
      //       // { path: ":id", loader: bookingLoader, Component: BookingPage },
      //     },
      //   ],
      // },
      //
      // {
      //   // components with both poster hall and filters
      //   Component: SidebarLayout,
      //   children: [SignInRoute],
      // },
    ],
  },

  // {
  //   // provide the child routes filters and lookups
  //   path: "/",
  //   element: <FiltersLayout />,
  //   children: [
  //     // redirect root to bookings
  //     { index: true, element: <Navigate replace to="/bookings" /> },
  //
  //     { path: "backdrop", Component: Backdrop },
  //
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
