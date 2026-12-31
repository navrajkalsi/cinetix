import {
  FilterKeys,
  PageFilters,
  type Collection,
  type Filter,
  type Filters,
  type FiltersFull,
  type Page,
} from "./types";
import type { Movie } from "@/features/movies/types";
import type { Location } from "@/features/locations/types";
import type { Format } from "@/features/formats/types";
import { today } from "@/constants";
import type { Stats, StatsFull } from "@/features/stats/types";
import { findArray, findArrayStrict } from "@/utils";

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

export function extendFilters(
  filters: Filters,
  unfiltered: Collection,
): FiltersFull {
  // extended filters
  // these filters are always valid, as the models they refer to are derived from the found bookings
  // therefore if the user enters invalid ids manually in the url, the filter is not applied.
  return {
    // current year should be the max allowed filter
    year: filters.year,
    movie: filters.movie
      ? findArray(filters.movie, unfiltered.movies)
      : undefined,
    location: filters.location
      ? findArray(filters.location, unfiltered.locations)
      : undefined,
    format: filters.format
      ? findArray(filters.format, unfiltered.formats)
      : undefined,
  } satisfies FiltersFull;
}

export function extendStats(stats: Stats, unfiltered: Collection): StatsFull {
  return {
    ...stats,
    most_watched_movies: stats.most_watched_movies.map(([id, times]) => [
      findArrayStrict(id, unfiltered.movies),
      times,
    ]),
    most_visited_locations: stats.most_visited_locations.map(([id, times]) => [
      findArrayStrict(id, unfiltered.locations),
      times,
    ]),
    most_experienced_formats: stats.most_experienced_formats.map(
      ([id, times]) => [findArrayStrict(id, unfiltered.formats), times],
    ),
  } satisfies StatsFull;
}

export function applyFilters(
  unfiltered: Collection,
  filters: FiltersFull,
  activePage: Page,
) {
  const validFilters = PageFilters[activePage];

  // filtered lookups, derived when filtering the bookings
  const years = new Set<number>();
  const movies = new Set<Movie>();
  const locations = new Set<Location>();
  const formats = new Set<Format>();

  const filtered = unfiltered.bookings.filter((booking) => {
    const bookingYear = booking.date.getFullYear();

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

    if (
      validFilters.includes("movie") &&
      filters.movie &&
      booking.movie.id !== filters.movie.id
    )
      return false;

    if (
      validFilters.includes("location") &&
      filters.location &&
      booking.location.id !== filters.location.id
    )
      return false;

    if (
      validFilters.includes("format") &&
      filters.format &&
      booking.format.id !== filters.format.id
    )
      return false;

    years.add(bookingYear);
    movies.add(booking.movie);
    locations.add(booking.location);
    formats.add(booking.format);

    return true;
  });

  return {
    bookings: filtered,
    years: Array.from(years),
    movies: Array.from(movies),
    locations: Array.from(locations),
    formats: Array.from(formats),
  } satisfies Collection;
}
