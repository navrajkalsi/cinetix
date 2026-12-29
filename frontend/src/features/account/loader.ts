import type { User } from "../auth/types";
import fetchAPI from "@/lib/api";

export const loader = async (): Promise<User> => {
  const user = await fetchAPI<User>("/auth/me");
  return user;
};
