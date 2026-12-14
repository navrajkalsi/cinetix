import type { Format } from "../formats/types";
import type { Movie } from "../movies/types";
import type { Location } from "../locations/types";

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

// Model received from backend API.
export interface Booking extends BookingBase {
  id: number;
}

// Model for creating a new booking in the database from user input.
export interface BookingCreate extends BookingBase { }

// Model with included references.
export interface BookingFull extends Booking {
  movie: Movie;
  location: Location;
  format: Format;
}

export interface LoaderData {
  // All the bookings, without any filters applied.
  bookings: BookingFull[];
}
