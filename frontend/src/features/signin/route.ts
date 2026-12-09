import type { RouteObject } from "react-router";
import SignIn from "./SignIn";
import { loader } from "./loaders";
import { queryClient } from "@/queryClient";

export const route: RouteObject = {
  path: "signin",
  Component: SignIn,
  loader: loader(queryClient),
};
