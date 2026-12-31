import { queries as bookingQueries } from "@/features/bookings/queries";
import { queries as movieQueries } from "@/features/movies/queries";
import { queries as locationQueries } from "@/features/locations/queries";
import { queries as formatQueries } from "@/features/formats/queries";
import { queryOptions } from "@tanstack/react-query";
import type { BookingFull } from "@/features/bookings/types";
import type { Movie } from "@/features/movies/types";
import type { Location } from "@/features/locations/types";
import type { Format } from "@/features/formats/types";
import { findArrayStrict, parseDate, parseTime } from "@/utils";
import type { Collection } from "./types";

export const queries = {
  unfiltered: (creator: boolean) =>
    queryOptions({
      queryKey: ["bookings", "movies", "locations", "formats"] as const,
      queryFn: async ({ client }) => {
        // choose bookings based on creator or actual logged in user
        const bookingsBare = await (creator
          ? client.query(bookingQueries.creator)
          : client.query(bookingQueries.user));

        const [allMovies, allLocations, allFormats] = await Promise.all([
          client.query(movieQueries.all),
          client.query(locationQueries.all),
          client.query(formatQueries.all),
        ]);

        // rest of collection derived from the bookings
        const years = new Set<number>();
        const movies = new Set<Movie>();
        const locations = new Set<Location>();
        const formats = new Set<Format>();

        // extended bookings
        const bookings: BookingFull[] = bookingsBare.map((booking) => {
          const movie = findArrayStrict(booking.movie_id, allMovies);
          const location = findArrayStrict(booking.location_id, allLocations);
          const format = findArrayStrict(booking.format_id, allFormats);

          const date = parseDate(booking.date);
          const time = booking.time ? parseTime(booking.time) : null;

          years.add(date.getFullYear());
          movies.add(movie);
          locations.add(location);
          formats.add(format);
          return {
            ...booking,
            date,
            time,
            movie,
            location,
            format,
          } satisfies BookingFull;
        });

        return {
          bookings,
          years: Array.from(years),
          movies: Array.from(movies),
          locations: Array.from(locations),
          formats: Array.from(formats),
        } satisfies Collection;
      },
    }),
};
