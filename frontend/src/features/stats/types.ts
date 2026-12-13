export interface Stats {
  year: number | null;
  bookings: number;
  movies: number;
  locations: number;
  formats: number;
  minutes: number;
  bookings_without_minutes: number;
  cost: number;
  bookings_without_cost: number;
  most_watched_movies: [number, number][];
  most_visited_locations: [number, number][];
  most_experienced_formats: [number, number][];
}

// Props for each child slide and the main parent components.
export interface Props {
  stats: Stats;
}
