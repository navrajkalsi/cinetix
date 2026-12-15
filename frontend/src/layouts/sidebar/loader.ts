import { queries } from "@/features/auth/queries";
import type { QueryClient } from "@tanstack/react-query";
import type { LoaderFunctionArgs } from "react-router";
import {
  PageKeys,
  type FiltersFull,
  type LoaderData,
  type UserData,
} from "./types";
import { parseFilters } from "./utils";
import { queries as bookingQueries } from "@/features/bookings/queries";
import { queries as movieQueries } from "@/features/movies/queries";
import { queries as locationQueries } from "@/features/locations/queries";
import { queries as formatQueries } from "@/features/formats/queries";
import { queries as statsQueries } from "@/features/stats/queries";
import type { Stats } from "@/features/stats/types";
import type { BookingFull } from "@/features/bookings/types";
import type { Movie } from "@/features/movies/types";
import type { Location } from "@/features/locations/types";
import type { Format } from "@/features/formats/types";
import { parseISO } from "date-fns";
import { today } from "@/constants";

function find<T extends { id: number }>(needle: number, haystack: T[]) {
  const res = haystack.find((hay) => hay.id === needle);
  if (res) return res;
  throw Error("Entity not found in the supplied list.");
}

export const loader =
  (qc: QueryClient) =>
    async ({ url }: LoaderFunctionArgs) => {
      const page = PageKeys.find((key) =>
        url.pathname.startsWith("/" + key.toLowerCase()),
      );
      const filters = parseFilters(url.searchParams);
      const partials = await qc.query(bookingQueries.all); // bookings with ids
      const years: Set<number> = new Set();
      const movies: Map<number, Movie> = new Map();
      const locations: Map<number, Location> = new Map();
      const formats: Map<number, Format> = new Map();
      const bookings: BookingFull[] = await Promise.all(
        partials.map(async (booking) => {
          const [movie, location, format] = await Promise.all([
            await qc.query(movieQueries.one(booking.movie_id)),
            await qc.query(locationQueries.one(booking.location_id)),
            await qc.query(formatQueries.one(booking.format_id)),
          ]);
          const date = parseISO(booking.date);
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
            movie,
            location,
            format,
          } satisfies BookingFull;
        }),
      );

      // possible filter values
      // these are not all the values present in the db, just the ones for this user
      const userData: UserData = {
        bookings,
        years: Array.from(years),
        movies: Array.from(movies.values()),
        locations: Array.from(locations.values()),
        formats: Array.from(formats.values()),
      };

      // load stats with ids
      const stats: Stats = await qc.query(statsQueries.stats(filters.year));

      return {
        filters: {
          // current year should be the max allowed filter
          year:
            filters.year && filters.year > today.getFullYear()
              ? today.getFullYear()
              : filters.year,
          movie: filters.movie
            ? userData.movies.find((m) => m.id === filters.movie)
            : undefined,
          location: filters.location
            ? userData.locations.find((l) => l.id === filters.location)
            : undefined,
          format: filters.format
            ? userData.formats.find((f) => f.id === filters.format)
            : undefined,
        } satisfies FiltersFull,
        user: await qc.query(queries.user),
        userData,
        statsFull: {
          ...stats,
          most_watched_movies: stats.most_watched_movies.map(([id, times]) => [
            find(id, userData.movies),
            times,
          ]),
          most_visited_locations: stats.most_visited_locations.map(
            ([id, times]) => [find(id, userData.locations), times],
          ),
          most_experienced_formats: stats.most_experienced_formats.map(
            ([id, times]) => [find(id, userData.formats), times],
          ),
        },
        activePage: page,
      } satisfies LoaderData;
    };
