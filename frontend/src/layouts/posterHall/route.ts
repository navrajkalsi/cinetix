import type { RouteObject } from "react-router";
import { loader } from "./loader";
import { queryClient } from "@/queryClient";
import PosterHallLayout from "./PosterHallLayout";

export const route: (children: RouteObject[]) => RouteObject = (children) => {
  return {
    Component: PosterHallLayout,
    loader: loader(queryClient),
    children,
  };
};
