import type { QueryClient } from "@tanstack/react-query";
import { queries } from "./queries";
import { showUserToast } from "@/utils";
import { ApiError } from "@/lib/api";
import { redirect } from "react-router";

export const loader = (qc: QueryClient) => async (): Promise<null> => {
  try {
    const user = await qc.query(queries.user);
    showUserToast(user.first_name + " " + user.last_name);
    throw redirect("/bookings"); // logged in
  } catch (e) {
    if (e instanceof ApiError && e.status && e.status[0] === 401) return null; // not logged in, let user signin
    throw e;
  }
};
