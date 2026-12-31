import fetchAPI from "@/lib/api";
import type { Stats } from "./types";

export const api = {
  getCreator: async (year?: number, signal?: AbortSignal) =>
    await fetchAPI<Stats>(
      year ? `/stats/creator/?year=${year}` : "/stats/creator/",
      {
        signal,
      },
    ),
  getUser: async (year?: number, signal?: AbortSignal) =>
    await fetchAPI<Stats>(year ? `/stats/?year=${year}` : "/stats/", {
      signal,
    }),
};
