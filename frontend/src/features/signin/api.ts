import fetchAPI from "@/lib/api";
import type { User } from "./types";

export const api = {
  authGoogle: (code: string) =>
    fetchAPI<User>("/auth/google", {
      method: "POST",
      body: JSON.stringify({ code }),
    }),
  getUser: (signal?: AbortSignal) => fetchAPI<User>("/auth/me", { signal }),
};
