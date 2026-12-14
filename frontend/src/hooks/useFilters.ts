import type { BookingFull } from "@/features/bookings/types";
import {
  PageFilters,
  type FiltersFull,
  type Page,
} from "@/layouts/sidebar/types";
import { parseISO } from "date-fns";

const today = new Date();

// Filters the provided bookings based on the valid filters for the supplied page.
export default function useFilters(
  bookings: BookingFull[],
  filters: FiltersFull,
  activePage: Page,
  // include the future bookings as well
  future: boolean = false,
) {
  const validFilters = PageFilters[activePage];

  const filterBooking = (booking: BookingFull) => {
    if (future) {
      if (filters.year && parseISO(booking.date).getFullYear() < filters.year)
        return false;
      if (parseISO(booking.date).getFullYear() < today.getFullYear())
        return false;
    }

    if (
      validFilters.includes("year") &&
      filters.year &&
      parseISO(booking.date).getFullYear() !== filters.year
    )
      return false;

    if (
      validFilters.includes("movie") &&
      filters.movie &&
      booking.movie_id !== filters.movie.id
    )
      return false;

    if (
      validFilters.includes("location") &&
      filters.location &&
      booking.location_id !== filters.location.id
    )
      return false;

    if (
      validFilters.includes("format") &&
      filters.format &&
      booking.format_id !== filters.format.id
    )
      return false;

    return true;
  };

  return bookings.filter(filterBooking);
}
