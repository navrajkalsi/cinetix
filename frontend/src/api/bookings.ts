import {
  type Booking,
  type BookingCreate,
  type BookingsParams,
} from "../models/bookings";

export async function getBooking(
  id: number,
  signal?: AbortSignal,
): Promise<Booking> {
  return bookingsAPI.getBooking(id, signal);
}

export async function getBookings({
  year,
  movieId,
  locationId,
  formatId,
  includeFuture,
  signal,
}: {
  year?: number;
  movieId?: number;
  locationId?: number;
  formatId?: number;
  includeFuture?: boolean;
  signal?: AbortSignal;
}): Promise<Booking[]> {
  return bookingsAPI.getBookings(
    { year, movieId, locationId, formatId, includeFuture },
    signal,
  );
}

export async function postBooking(model: BookingCreate): Promise<Booking> {
  const headers = new Headers();
  headers.set("Content-Type", "application/json");
  headers.set("Accept", "application/json");

  const response = await fetch("/api/bookings/", {
    method: "POST",
    headers: headers,
    credentials: "include",
    body: JSON.stringify(model),
  });

  if (!response.ok)
    throw new Error(`Failed to add booking: ${response.statusText}`);

  return response.json();
}

const toSearchParams = (model: BookingsParams) => {
  const params = new URLSearchParams();
  if (model.year !== undefined) params.set("year", String(model.year));
  if (model.movieId !== undefined)
    params.set("movie_id", String(model.movieId));
  if (model.locationId !== undefined)
    params.set("location_id", String(model.locationId));
  if (model.formatId !== undefined)
    params.set("format_id", String(model.formatId));
  if (model.includeFuture !== undefined)
    params.set("include_future", String(model.includeFuture));
  return params;
};

export const bookingsAPI = {
  getBookings: async (
    params: BookingsParams,
    signal?: AbortSignal,
  ): Promise<Booking[]> => {
    const searchParams = toSearchParams(params);
    const response = await fetch("/api/bookings?" + searchParams.toString(), {
      credentials: "include",
      signal,
    });
    if (!response.ok)
      throw new Error(`Failed to fetch bookings: ${response.statusText}`);
    return await response.json();
  },

  getBooking: async (id: number, signal?: AbortSignal): Promise<Booking> => {
    const response = await fetch(`/api/bookings/${id}`, {
      signal,
      credentials: "include",
    });
    if (!response.ok) {
      throw new Error(`Failed to fetch booking: ${response.statusText}`);
    }
    return await response.json();
  },
};
