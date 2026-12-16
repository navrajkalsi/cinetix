import type { RouteObject } from "react-router";
import Grid from "./Grid";

export const route: RouteObject[] = [
  {
    path: "/movies",
    Component: Grid,
  },
  {
    path: "/locations",
    Component: Grid,
  },
  {
    path: "/formats",
    Component: Grid,
  },
];
