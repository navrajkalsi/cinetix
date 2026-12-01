import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import BookingNew from "./pages/bookings/BookingNew";
import { createAsyncStoragePersister } from "@tanstack/query-async-storage-persister";
import { PersistQueryClientProvider } from "@tanstack/react-query-persist-client";
import { LookupsProvider } from "./context/LookupProvider";
import BookingPage from "./pages/bookings/Booking";
import Details from "./layouts/DetailsLayout";
import FiltersLayout from "./layouts/SidebarLayout";
import Bookings from "./pages/bookings/Bookings";
import {
  bookingLoader,
  bookingsLoader,
  formatLoader,
  locationLoader,
  movieLoader,
} from "./loaders";
import Backdrop from "./components/Backdrop";
import ListLayout from "./layouts/ListLayout";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import PosterHallLayout from "./layouts/PosterHallLayout";

// TODO add cache invalidation for bookings
const queryClient = new QueryClient({
  defaultOptions: { queries: { gcTime: Infinity, staleTime: Infinity } },
});
const persister = createAsyncStoragePersister({
  storage: window.localStorage,
  key: "cinetix",
});

const router = createBrowserRouter([
  {
    path: "login",
    element: (
      <PersistQueryClientProvider
        client={queryClient}
        persistOptions={{ persister, maxAge: Infinity }}
      >
        <PosterHallLayout>
          <Login />
        </PosterHallLayout>
      </PersistQueryClientProvider>
    ),
  },

  {
    path: "signup",
    element: (
      <PersistQueryClientProvider
        client={queryClient}
        persistOptions={{ persister, maxAge: Infinity }}
      >
        <PosterHallLayout>
          <Signup />
        </PosterHallLayout>
      </PersistQueryClientProvider>
    ),
  },

  {
    // provide the child routes filters and lookups
    path: "/",
    element: (
      <QueryClientProvider client={queryClient}>
        <LookupsProvider>
          <FiltersLayout />
        </LookupsProvider>
      </QueryClientProvider>
    ),
    children: [
      // redirect root to bookings
      { index: true, element: <Navigate replace to="/bookings" /> },

      { path: "backdrop", Component: Backdrop },

      {
        path: "bookings",
        children: [
          { index: true, loader: bookingsLoader, Component: Bookings },
          { path: "new", Component: BookingNew },
          { path: ":id", loader: bookingLoader, Component: BookingPage },
        ],
      },

      {
        path: "movies",
        children: [
          { index: true, element: <ListLayout entity="movies" /> },
          { path: ":id", loader: movieLoader, Component: Details },
        ],
      },

      {
        path: "locations",
        children: [
          { index: true, element: <ListLayout entity="locations" /> },
          { path: ":id", loader: locationLoader, Component: Details },
        ],
      },

      {
        path: "formats",
        children: [
          { index: true, element: <ListLayout entity="formats" /> },
          { path: ":id", loader: formatLoader, Component: Details },
        ],
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
