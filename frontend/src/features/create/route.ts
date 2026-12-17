import type { RouteObject } from "react-router";
import Create from "./Create";
import { loader } from "./loader";
import { queryClient } from "@/queryClient";

export const route: RouteObject = {
  path: "create",
  loader: loader(queryClient),
  Component: Create,
};
