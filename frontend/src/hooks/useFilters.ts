import { today } from "@/constants";
import type { BookingFull } from "@/features/bookings/types";
import {
  PageFilters,
  type FiltersFull,
  type Page,
} from "@/layouts/sidebar/types";

// Filters the provided bookings based on the valid filters for the supplied page.
export default function useFilters(
  bookings: BookingFull[],
  filters: FiltersFull,
  activePage: Page,
) {
  const validFilters = PageFilters[activePage];

  const filterBooking = (booking: BookingFull) => {
    if (validFilters.includes("year") && filters.year)
      // include all future bookings with current year
      if (
        filters.year === today.getFullYear() &&
        booking.date.getFullYear() < filters.year
      )
        return false;
      else if (booking.date.getFullYear() !== filters.year) return false;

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
