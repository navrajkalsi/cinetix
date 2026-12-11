import fetchAPI from "@/lib/api";
import type { Format } from "./types";

export const api = {
  getAll: (signal?: AbortSignal) => fetchAPI<Format[]>("/formats/", { signal }),
  getOne: (id: number, signal?: AbortSignal) =>
    fetchAPI<Format>("/formats/" + id, { signal }),
};
