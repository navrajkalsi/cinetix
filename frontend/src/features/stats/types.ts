import type { Format } from "../formats/types";
import type { Location } from "../locations/types";
import type { Movie } from "../movies/types";

export interface StatsBase {
  year: number | null;
  bookings: number;
  movies: number;
  locations: number;
  formats: number;
  minutes: number;
  bookings_without_minutes: number;
  cost: number;
  bookings_without_cost: number;
}

// Model received from backend API.
export interface Stats extends StatsBase {
  most_watched_movies: [number, number][];
  most_visited_locations: [number, number][];
  most_experienced_formats: [number, number][];
}

// Filled in by the sidebar loader.
export interface StatsFull extends StatsBase {
  most_watched_movies: [Movie, number][];
  most_visited_locations: [Location, number][];
  most_experienced_formats: [Format, number][];
}
// Props for each child slide and the main parent components.
export interface Props {
  stats: StatsFull;
}
