import type { RouteObject } from "react-router";
import { loader } from "./loader";
import { queryClient } from "@/queryClient";
import SidebarLayout from "./SidebarLayout";
import LoadScreen from "@/components/LoadScreen";

export const route: (children: RouteObject[]) => RouteObject = (children) => {
  return {
    Component: SidebarLayout,
    loader: loader(queryClient),
    shouldRevalidate: () => true,
    HydrateFallback: LoadScreen,
    children,
  };
};
