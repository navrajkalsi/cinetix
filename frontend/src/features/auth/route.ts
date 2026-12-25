import { type RouteObject } from "react-router";
import SignIn from "./SignIn";
import { logoutLoader, signInLoader } from "./loader";
import { queryClient } from "@/queryClient";
import { Fragment } from "react/jsx-runtime";

export const route: RouteObject[] = [
  {
    path: "signin",
    Component: SignIn,
    loader: signInLoader(queryClient),
  },
  {
    path: "logout",
    Component: Fragment,
    loader: logoutLoader(queryClient),
  },
];
