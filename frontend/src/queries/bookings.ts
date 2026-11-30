import { bookingsAPI } from "@/api/bookings";
import type { BookingsParams } from "@/models/bookings";
import { queryOptions } from "@tanstack/react-query";

export const bookingsQueries = {
  base: () => ["bookings"] as const,

  all: (params: BookingsParams) =>
    queryOptions({
      queryKey: [...bookingsQueries.base(), params] as const,
      queryFn: ({ signal }) => bookingsAPI.getBookings(params, signal),
      staleTime: Infinity, // only invalidated manually
    }),

  one: (id: number) =>
    queryOptions({
      queryKey: [...bookingsQueries.base(), id] as const,
      queryFn: ({ signal }) => bookingsAPI.getBooking(id, signal),
      staleTime: Infinity,
    }),
};
