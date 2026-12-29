import fetchAPI from "@/lib/api";
import type { User } from "./types";

export const api = {
  authGoogle: async (code: string) =>
    await fetchAPI<User>("/auth/google", {
      method: "POST",
      body: JSON.stringify({ code }),
    }),
  getUser: async (signal?: AbortSignal) =>
    await fetchAPI<User>("/auth/me", { signal }, true),
};
