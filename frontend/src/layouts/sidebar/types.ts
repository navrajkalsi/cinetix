import type { User } from "@/features/auth/types";
import type { Format } from "@/features/formats/types";
import type { Location } from "@/features/locations/types";
import type { Movie } from "@/features/movies/types";
import { FileVideoCameraIcon, type LucideIcon } from "lucide-react";

export const PageKeys = ["Bookings", "Movies", "Locations", "Formats"] as const;
export type Page = (typeof PageKeys)[number];

export interface PageExtended {
  path: string;
  icon: LucideIcon;
}

export const Pages: Record<Page, PageExtended> = {
  Bookings: { path: "/bookings", icon: FileVideoCameraIcon },
  Movies: { path: "/movies", icon: FileVideoCameraIcon },
  Locations: { path: "/locations", icon: FileVideoCameraIcon },
  Formats: { path: "/formats", icon: FileVideoCameraIcon },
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
  activePage?: Page;
  defaultOpen: boolean;
}
