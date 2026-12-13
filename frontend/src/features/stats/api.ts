import fetchAPI from "@/lib/api";
import type { Stats } from "./types";

export const api = {
  getStats: (year?: number, signal?: AbortSignal) =>
    fetchAPI<Stats>(year ? `/stats/?year=${year}` : "/stats/", { signal }),
};
