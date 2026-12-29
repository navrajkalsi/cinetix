import { type QueryClient } from "@tanstack/react-query";
import { queries } from "./queries";
import { showLogoutToast, showUserToast } from "@/utils";
import fetchAPI, { ApiError } from "@/lib/api";
import { redirect } from "react-router";

export const signInLoader = (qc: QueryClient) => async (): Promise<null> => {
  let user;

  try {
    user = await qc.query(queries.user);
  } catch (e) {
    if (e instanceof ApiError && e.status && e.status[0] === 401) return null; // not logged in, let user signin
    throw e;
  }

  showUserToast(user.first_name + " " + user.last_name);
  throw redirect("/bookings"); // logged in
};

export const logoutLoader = (qc: QueryClient) => async (): Promise<void> => {
  await fetchAPI("/auth/logout", { method: "POST" }, true);
  qc.removeQueries({ predicate: (q) => q.queryKey[0] !== "posters" });
  showLogoutToast();
  throw redirect("/signin");
};
