import { type Page } from "@/layouts/sidebar/types";
import type { BookingFull } from "../bookings/types";
import type { Format } from "../formats/types";
import type { Location } from "../locations/types";
import type { Movie } from "../movies/types";

export interface LoaderData {
  id: number;
}

export interface PageDataRecord extends Record<
  Page,
  BookingFull | Movie | Location | Format
> {
  bookings: BookingFull;
  movies: Movie;
  locations: Location;
  formats: Format;
}

export type PageData = {
  [K in keyof PageDataRecord]: { page: K; data: PageDataRecord[K] };
}[keyof PageDataRecord];
