import fetchAPI from "@/lib/api";
import type { Location } from "./types";

export const api = {
  getAll: (signal?: AbortSignal) =>
    fetchAPI<Location[]>("/locations/", { signal }),
  getOne: (id: number, signal?: AbortSignal) =>
    fetchAPI<Location>("/locations/" + id, { signal }),
};
