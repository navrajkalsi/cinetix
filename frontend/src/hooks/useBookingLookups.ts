import type { Booking } from "../models/bookings";
import type { Format } from "../models/formats";
import type { Location } from "../models/locations";
import type { Movie } from "../models/movies";
import useFormat from "./useFormat";
import useLocation from "./useLocation";
import useMovie from "./useMovie";

export default function useBookingLookups(
  booking: Booking,
): [Movie, Location, Format] {
  const movie = useMovie(booking.movie_id);
  const location = useLocation(booking.location_id);
  const format = useFormat(booking.format_id);

  return [movie, location, format];
}
