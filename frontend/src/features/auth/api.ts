import fetchAPI from "@/lib/api";
import type { EmailExists, User } from "./types";

export const api = {
  emailExists: async (email: string) =>
    await fetchAPI<EmailExists>("/auth/email/exists", {
      method: "POST",
      body: JSON.stringify({ email }),
    }),
  authGoogle: async (code: string) =>
    await fetchAPI<User>("/auth/google", {
      method: "POST",
      body: JSON.stringify({ code }),
    }),
  getUser: async (signal?: AbortSignal) =>
    await fetchAPI<User>("/auth/me", { signal }, true),
};
