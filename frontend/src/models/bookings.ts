import type { Format } from "./formats";
import type { Location } from "./locations";
import { type Movie } from "./movies";

// Model with common fields for all booking models.
interface BookingBase {
  external_id: string | null;
  date: string;
  time: string | null;
  seats: string[];
  price: number | null;
  movie_id: number;
  location_id: number;
  format_id: number;
  source: "manual" | "auto" | "auto_edit";
}

// Model recived from database api
export interface Booking extends BookingBase {
  id: number;
}

// Model for creating a new booking in the database from user input
export interface BookingCreate extends BookingBase { }

// Model with included references
export interface BookingComplete extends Booking {
  movie: Movie;
  location: Location;
  format: Format;
}

// params for fetching bookings
export interface BookingsParams {
  year?: number;
  movieId?: number;
  locationId?: number;
  formatId?: number;
  includeFuture?: boolean;
}
