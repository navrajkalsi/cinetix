import type { RouteObject } from "react-router";
import Bookings from "./Bookings";

export const route: RouteObject = {
  path: "bookings",
  children: [{ index: true, Component: Bookings }],
};
