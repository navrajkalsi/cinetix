import fetchAPI from "@/lib/api";
import type { Format } from "./types";

export const api = {
  getAll: async (signal?: AbortSignal) =>
    await fetchAPI<Format[]>("/formats/", { signal }),
};
