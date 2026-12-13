import type { User } from "@/features/auth/types";
import type { Format } from "@/features/formats/types";
import type { Location } from "@/features/locations/types";
import type { Movie } from "@/features/movies/types";
import type { Stats } from "@/features/stats/types";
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

export const FilterKeys = [
  "year",
  "movieId",
  "locationId",
  "formatId",
] as const;
export type Filter = (typeof FilterKeys)[number];
export type FilterData = number | undefined;
export type Filters = Record<Filter, FilterData>;

export const PageFilters: Record<Page, readonly Filter[]> = {
  Bookings: ["year", "locationId", "formatId"],
  Movies: ["locationId", "formatId"],
  Locations: ["year", "movieId", "formatId"],
  Formats: ["year", "movieId", "locationId"],
};

export interface LoaderData {
  filters: Filters;
  user: User;
  // Movies, Locations and Formats that are present in the user bookings.
  userData: [Movie[], Location[], Format[]];
  stats: Stats;
  activePage?: Page;
}
