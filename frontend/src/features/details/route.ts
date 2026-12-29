import type { RouteObject } from "react-router";
import { loader } from "./loader";
import Details from "./Details";

export const route: RouteObject[] = [
  {
    path: "/bookings/:id",
    loader: loader,
    Component: Details,
  },
  {
    path: "/movies/:id",
    loader: loader,
    Component: Details,
  },
  {
    path: "/locations/:id",
    loader: loader,
    Component: Details,
  },
  {
    path: "/formats/:id",
    loader: loader,
    Component: Details,
  },
];
