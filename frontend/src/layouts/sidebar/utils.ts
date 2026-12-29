import type { BookingFull } from "@/features/bookings/types";
import {
  FilterKeys,
  PageFilters,
  type Filter,
  type Filters,
  type FiltersFull,
  type OutletData,
  type Page,
} from "./types";
import type { Movie } from "@/features/movies/types";
import type { Location } from "@/features/locations/types";
import type { Format } from "@/features/formats/types";
import { today } from "@/constants";

const yearPattern = /^\d{4}$/; // only 4 digits
const idPattern = /^\d+$/; // at least one digit

const parseYear = (s: string) => (yearPattern.test(s) ? Number(s) : undefined);
const parseId = (s: string) => (idPattern.test(s) ? Number(s) : undefined);

const parsers: Record<Filter, (s: string) => number | undefined> = {
  year: parseYear,
  movie: parseId,
  location: parseId,
  format: parseId,
};

// Parses all the filters from the provided params.
// Caller may choose to use as many or as little as they want.
export function parseFilters(params: URLSearchParams): Filters {
  let out = {} as Filters;
  FilterKeys.forEach((key) => (out[key] = parsers[key](params.get(key) ?? "")));
  return out;
}

export function applyFilters(
  unfiltered: BookingFull[],
  filters: FiltersFull,
  activePage: Page,
) {
  const validFilters = PageFilters[activePage];

  const years: Set<number> = new Set();
  const movies: Map<number, Movie> = new Map();
  const locations: Map<number, Location> = new Map();
  const formats: Map<number, Format> = new Map();

  const filterBooking = (booking: BookingFull) => {
    const bookingYear = booking.date.getFullYear();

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

    years.add(bookingYear);
    movies.set(booking.movie_id, booking.movie);
    locations.set(booking.location_id, booking.location);
    formats.set(booking.format_id, booking.format);

    // year filter is handled a little differently for bookings page.
    // if year is not filtered, then bookings from current and upcoming years must be present
    // if year is provided, then bookings from that specific year must be present
    if (
      activePage === "bookings" &&
      !filters.year &&
      bookingYear < today.getFullYear()
    )
      return false;

    // year is a valid filter and year was provided
    if (
      validFilters.includes("year") &&
      filters.year &&
      bookingYear !== filters.year
    )
      return false;

    return true;
  };

  const filtered = unfiltered.filter(filterBooking);
  return {
    filters,
    activePage,
    bookings: filtered,
    years: Array.from(years),
    movies: Array.from(movies.values()),
    locations: Array.from(locations.values()),
    formats: Array.from(formats.values()),
  } satisfies OutletData;
}
