import * as z from "zod";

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
      z
        .string("Please enter a valid seat.")
        .trim()
        .toUpperCase()
        .regex(seatPattern, "Seat must be in format: A1 or A-1")
        .transform((s) => s.replace("-", "")),
    )
    .max(maxSeats, `Only ${maxSeats} seats are allowed per booking.`)
    .superRefine((seats, ctx) => {
      const seen = new Set<string>();
      seats.forEach((s, i) => {
        if (seen.has(s))
          ctx.addIssue({
            code: "custom",
            message: "Duplicate seat",
            path: [i], // makes the error reach controller with name: seats.i
          });
        seen.add(s);
      });
    })
    .optional(),
});

// ts type constructed by zod after validation
type Infered = z.infer<typeof schema>;
