import type { QueryClient } from "@tanstack/react-query";
import { queries } from "./queries";
import { queries as movieQueries } from "../movies/queries";
import { queries as locationQueries } from "../locations/queries";
import { queries as formatQueries } from "../formats/queries";
import type { BookingFull, LoaderData } from "./types";

export const loader = (qc: QueryClient) => async () => {
  const partials = await qc.query(queries.all);
  const bookings = await Promise.all(
    partials.map(async (booking) => {
      const [movie, location, format] = await Promise.all([
        await qc.query(movieQueries.one(booking.movie_id)),
        await qc.query(locationQueries.one(booking.location_id)),
        await qc.query(formatQueries.one(booking.format_id)),
      ]);
      return { ...booking, movie, location, format } satisfies BookingFull;
    }),
  );

  return { bookings } satisfies LoaderData;
};
