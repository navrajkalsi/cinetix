import { queries } from "@/features/auth/queries";
import type { QueryClient } from "@tanstack/react-query";
import type { LoaderFunctionArgs } from "react-router";
import { PageKeys, type FiltersFull, type LoaderData } from "./types";
import { applyFilters, parseFilters } from "./utils";
import { queries as bookingQueries } from "@/features/bookings/queries";
import { queries as movieQueries } from "@/features/movies/queries";
import { queries as locationQueries } from "@/features/locations/queries";
import { queries as formatQueries } from "@/features/formats/queries";
import { queries as statsQueries } from "@/features/stats/queries";
import type { Stats, StatsFull } from "@/features/stats/types";
import type { BookingFull } from "@/features/bookings/types";
import type { Movie } from "@/features/movies/types";
import type { Location } from "@/features/locations/types";
import type { Format } from "@/features/formats/types";
import { today } from "@/constants";
import { parseDate, parseTime } from "@/utils";

// This is the most important loader in the project
// parses filters from url
// prepares bookings, extends them to include full lookup models instead of ids.
// parses the raw date and time strings
// filters the bookings based on the current page.
// filters years array will merge any future years into current year

function find<T extends { id: number }>(
  needle: number,
  haystack: Map<number, T>,
) {
  const res = haystack.get(needle);
  if (res) return res;
  throw Error("Entity not found in the supplied map.");
}

export const loader =
  (qc: QueryClient) =>
    async ({ url }: LoaderFunctionArgs) => {
      const page = PageKeys.find((key) =>
        url.pathname.startsWith("/" + key.toLowerCase()),
      );
      if (!page) throw new Error("Unknown route");

      const filtersBare = parseFilters(url.searchParams);
      const bookingsBare = await qc.query(bookingQueries.all); // bookings with ids

      // found years
      const years: Set<number> = new Set();
      // found lookups for filters
      const movies: Map<number, Movie> = new Map();
      const locations: Map<number, Location> = new Map();
      const formats: Map<number, Format> = new Map();

      // extended bookings
      const bookings: BookingFull[] = await Promise.all(
        bookingsBare.map(async (booking) => {
          const [movie, location, format] = await Promise.all([
            await qc.query(movieQueries.one(booking.movie_id)),
            await qc.query(locationQueries.one(booking.location_id)),
            await qc.query(formatQueries.one(booking.format_id)),
          ]);
          const date = parseDate(booking.date);
          const time = booking.time ? parseTime(booking.time) : null;
          // only add till current year to filters
          years.add(
            date.getFullYear() > today.getFullYear()
              ? today.getFullYear()
              : date.getFullYear(),
          );
          movies.set(movie.id, movie);
          locations.set(location.id, location);
          formats.set(format.id, format);
          return {
            ...booking,
            date,
            time,
            movie,
            location,
            format,
          } satisfies BookingFull;
        }),
      );

      // extended filters
      // these filters are always valid, as the models they refer to are derived from the found bookings
      // therefore if the user enters invalid ids manually in the url, the filter is not applied.
      const filters = {
        // current year should be the max allowed filter
        year:
          filtersBare.year && filtersBare.year > today.getFullYear()
            ? today.getFullYear()
            : filtersBare.year,
        movie: filtersBare.movie ? movies.get(filtersBare.movie) : undefined,
        location: filtersBare.location
          ? locations.get(filtersBare.location)
          : undefined,
        format: filtersBare.format ? formats.get(filtersBare.format) : undefined,
      } satisfies FiltersFull;

      // load stats with ids
      const stats: Stats = await qc.query(statsQueries.stats(filters.year));

      return {
        user: await qc.query(queries.user),
        statsFull: {
          ...stats,
          most_watched_movies: stats.most_watched_movies.map(([id, times]) => [
            find(id, movies),
            times,
          ]),
          most_visited_locations: stats.most_visited_locations.map(
            ([id, times]) => [find(id, locations), times],
          ),
          most_experienced_formats: stats.most_experienced_formats.map(
            ([id, times]) => [find(id, formats), times],
          ),
        } satisfies StatsFull,
        filteredData: applyFilters(bookings, filters, page),
      } satisfies LoaderData;
    };
