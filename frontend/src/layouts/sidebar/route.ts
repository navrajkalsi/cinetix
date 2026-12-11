import type { RouteObject } from "react-router";
import { loader } from "./loader";
import { queryClient } from "@/queryClient";
import SidebarLayout from "./SidebarLayout";

export const route: (children: RouteObject[]) => RouteObject = (children) => {
  return {
    Component: SidebarLayout,
    loader: loader(queryClient),
    children,
  };
};
