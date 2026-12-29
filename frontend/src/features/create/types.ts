import * as z from "zod";
import type { Booking, BookingCreate, BookingFull } from "../bookings/types";
import type { Movie, MovieCreate } from "../movies/types";
import type { Location, LocationCreate } from "../locations/types";
import { queries as movieQueries } from "../movies/queries";
import { queries as locationQueries } from "../locations/queries";
import type { Format } from "../formats/types";

// allows upto 3 upper or lowercase letters, followed by optional '-', and upto 3 digits per seat
const seatPattern = /^[A-Za-z]{1,3}-?[0-9]{1,3}$/;
export const maxSeats = 20; // allow max 20 seats

// complete booking schema with full movie, location and format types
export const formSchema = z.object({
  movie: z.object(
    {
      name: z.string(),
      external_id: z.number(),
      poster_path: z.string().nullable(),
      release_date: z.string().nullable(),
    },
    "Please select a movie.",
  ),

  location: z.object(
    {
      name: z.string(),
      address: z.string(),
      external_id: z.string(),
    },
    "Please select a location.",
  ),

  format: z.object(
    { id: z.number(), name: z.string() },
    "Please select a format.",
  ),

  date: z.date("Please select a date."),

  time: z.iso.time("Invalid time.").optional(),

  price: z
    .number("Please enter a valid price.")
    .min(0.01, "Please enter a positive price or remove it.")
    .max(500, "Don't be crazy now!")
    .optional(),

  id: z
    .string("Please enter a valid Booking ID.")
    .uppercase()
    .min(5, "Booking ID must be 5 characters long.")
    .max(10, "Booking ID must be less than 10 characters.")
    .optional(),

  seats: z
    .array(
      z.object({
        value: z
          .string("Please enter a valid seat.")
          .trim()
          .toUpperCase()
          .regex(seatPattern, "Seat must be in format: A1 or A-1")
          .transform((s) => s.replace("-", "")),
      }),
    )
    .max(maxSeats, `Only ${maxSeats} seats are allowed per booking.`)
    .superRefine((seats, ctx) => {
      const seen = new Set<string>();
      seats.forEach((s, i) => {
        if (seen.has(s.value))
          ctx.addIssue({
            code: "custom",
            message: "Duplicate seat",
            path: [i], // makes the error reach controller with name: seats.i
          });
        seen.add(s.value);
      });
    })
    .optional(),
});

// All movies, locations, and formats in Cinetix database.
// Not all of these may be associated with bookings of the current user.
export interface LoaderData {
  movies: Movie[];
  locations: Location[];
  formats: Format[];
}

// ts type constructed by zod after validation
export type FormSchema = z.infer<typeof formSchema>;

// possible states when creating a new booking
export type FormState =
  | { status: "filling" } // user is filling the form
  | { status: "confirming"; data: BookingFull } // asking user for confirmation, after pressing submit
  | { status: "submitting"; data: BookingCreate } // user confirmed, making post request
  | { status: "success"; data: Booking } // api success
  | { status: "error"; data: string }; // error during post request

export const ComboboxConfig = {
  movie: {
    databaseGroup: "Cinetix",
    externalGroup: "TMDB",
    query: movieQueries.search,
    placeholder: "The Odyssey",
  } as const,
  location: {
    databaseGroup: "Cinetix",
    externalGroup: "Google Maps",
    query: locationQueries.search,
    placeholder: "Scotiabank Theatre Toronto",
  } as const,
};

type ComboboxTypes = typeof ComboboxConfig;
export type ComboboxType = keyof ComboboxTypes;

interface EntityTypes extends Record<
  ComboboxType,
  MovieCreate | LocationCreate
> {
  movie: MovieCreate;
  location: LocationCreate;
}

export type Entity<T extends ComboboxType> = EntityTypes[T];

// data needs to be grouped to work with combobox group
export interface ComboboxGroup<T extends ComboboxType> {
  name: ComboboxTypes[T]["databaseGroup"] | ComboboxTypes[T]["externalGroup"];
  list: Entity<T>[];
}

export type ComboboxState<T extends ComboboxType> = {
  data: ComboboxGroup<T>[]; //db group first
  query: string;
} & (
    | { status: "database" } // only db records
    | { status: "fetchingExternal" } // only db records, ext req in flight
    | { status: "external" } // both db and ext
    | { status: "externalError" } // db only, ext req failed
  );
