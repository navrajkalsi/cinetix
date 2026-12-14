import type { RouteObject } from "react-router";
import { loader } from "./loader";
import { queryClient } from "@/queryClient";
import Bookings from "./Bookings";

export const route: RouteObject = {
  path: "bookings",
  children: [{ index: true, loader: loader(queryClient), Component: Bookings }],
};
