import fetchAPI from "@/lib/api";
import type { Stats } from "./types";

export const api = {
  getStats: async (year?: number, signal?: AbortSignal) =>
    await fetchAPI<Stats>(year ? `/stats/?year=${year}` : "/stats/", {
      signal,
    }),
};
