import type { User } from "@/features/auth/types";
import type { BookingFull } from "@/features/bookings/types";
import type { Format } from "@/features/formats/types";
import type { Location } from "@/features/locations/types";
import type { Movie } from "@/features/movies/types";
import type { StatsFull } from "@/features/stats/types";
import {
  ClapperboardIcon,
  FileVideoCameraIcon,
  FilmIcon,
  MapPinIcon,
  PlusIcon,
  UserIcon,
  type LucideIcon,
} from "lucide-react";

// all child pages for a sidebar layout
export const PageKeys = [
  "bookings",
  "movies",
  "locations",
  "formats",
  "create",
  "account",
] as const;
export type Page = (typeof PageKeys)[number];

export interface PageExtended {
  path: string;
  icon: LucideIcon;
}

export const Pages: Record<Page, PageExtended> = {
  bookings: { path: "/bookings", icon: FileVideoCameraIcon },
  movies: { path: "/movies", icon: ClapperboardIcon },
  locations: { path: "/locations", icon: MapPinIcon },
  formats: { path: "/formats", icon: FilmIcon },
  create: { path: "/create", icon: PlusIcon },
  account: { path: "/account", icon: UserIcon },
};

export const FilterKeys = ["year", "movie", "location", "format"] as const;
export type Filter = (typeof FilterKeys)[number];
// Parsed url params.
export type Filters = Record<Filter, number | undefined>;
// Expanded filters with models, instead of IDs.
export interface FiltersFull extends Partial<
  Record<Filter, number | Movie | Location | Format>
> {
  year?: number;
  movie?: Movie;
  location?: Location;
  format?: Format;
}

export const PageFilters: Record<Page, readonly Filter[]> = {
  bookings: ["year", "location", "format"],
  movies: ["location", "format"],
  locations: ["year", "movie", "format"],
  formats: ["year", "movie", "location"],
  create: [],
  account: [],
};

export interface Lookups {
  movies: Movie[];
  locations: Location[];
  formats: Format[];
}

export interface Collection extends Lookups {
  // parent bookings from which other fields in this object are derived from.
  bookings: BookingFull[];
  years: number[];
}

// bookings with applied filters for the specified page.
// the years and other look up models listed are derived from the said filtered bookings.
export interface OutletData {
  filters: FiltersFull;
  activePage: Page;
  // is the active page the last route child
  primaryPage: boolean;
  unfiltered: Collection;
  filtered: Collection;
}

export interface LoaderData {
  // if no user is defined, then the data is of the creator
  user: User | null;
  // Full stats with movie,location and format models.
  stats: StatsFull;
  outletData: OutletData;
}
