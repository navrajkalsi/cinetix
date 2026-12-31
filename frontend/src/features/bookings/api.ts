import fetchAPI from "@/lib/api";
import type { Booking, BookingCreate } from "./types";

export const api = {
  getCreator: async (signal?: AbortSignal) =>
    await fetchAPI<Booking[]>("/bookings/creator/", { signal }),
  getUser: async (signal?: AbortSignal) =>
    await fetchAPI<Booking[]>("/bookings/", { signal }),
  add: async (booking: BookingCreate, signal?: AbortSignal) =>
    await fetchAPI<Booking>("/bookings/", {
      method: "POST",
      body: JSON.stringify(booking),
      signal,
    }),
  delete: async (id: number, signal?: AbortSignal) =>
    await fetchAPI<void>("/bookings/" + id, {
      method: "DELETE",
      signal,
    }),
};
