import type { User } from "@/features/auth/types";
import type { Format } from "@/features/formats/types";
import type { Location } from "@/features/locations/types";
import type { Movie } from "@/features/movies/types";
import type { StatsFull } from "@/features/stats/types";
import {
  ClapperboardIcon,
  FileVideoCameraIcon,
  FilmIcon,
  MapPinIcon,
  type LucideIcon,
} from "lucide-react";

export const PageKeys = ["Bookings", "Movies", "Locations", "Formats"] as const;
export type Page = (typeof PageKeys)[number];

export interface PageExtended {
  path: string;
  icon: LucideIcon;
}

export const Pages: Record<Page, PageExtended> = {
  Bookings: { path: "/bookings", icon: FileVideoCameraIcon },
  Movies: { path: "/movies", icon: ClapperboardIcon },
  Locations: { path: "/locations", icon: MapPinIcon },
  Formats: { path: "/formats", icon: FilmIcon },
};

export const FilterKeys = ["year", "movie", "location", "format"] as const;
export type Filter = (typeof FilterKeys)[number];
// Parsed url params.
export type Filters = Record<Filter, number | undefined>;
// Expanded filters with models, instead of IDs.
export interface FiltersFull {
  year?: number;
  movie?: Movie;
  location?: Location;
  format?: Format;
}

export const PageFilters: Record<Page, readonly Filter[]> = {
  Bookings: ["year", "location", "format"],
  Movies: ["location", "format"],
  Locations: ["year", "movie", "format"],
  Formats: ["year", "movie", "location"],
};

export interface LoaderData {
  filters: FiltersFull;
  user: User;
  // Movies, Locations and Formats that are present in the user bookings.
  userData: [Movie[], Location[], Format[]];
  // Full stats with movie,location and format models.
  statsFull: StatsFull;
  activePage?: Page;
}
