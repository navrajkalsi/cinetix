import fetchAPI from "@/lib/api";
import type { Booking } from "./types";

export const api = {
  getAll: async (signal?: AbortSignal) =>
    await fetchAPI<Booking[]>("/bookings/", { signal }),
  getYears: async (signal?: AbortSignal) =>
    await fetchAPI<number[]>("/bookings/years", { signal }),
};
