import type { RouteObject } from "react-router";
import Account from "./Account";
import { loader } from "./loader";

export const route: RouteObject = {
  path: "account",
  loader: loader,
  Component: Account,
};
