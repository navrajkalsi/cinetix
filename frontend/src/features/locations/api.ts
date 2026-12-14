import fetchAPI from "@/lib/api";
import type { Location } from "./types";

export const api = {
  getAll: async (signal?: AbortSignal) =>
    await fetchAPI<Location[]>("/locations/", { signal }),
};
