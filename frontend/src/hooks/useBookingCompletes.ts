import type { Booking, BookingComplete } from "../models/bookings";
import useBookingComplete from "./useBookingCompelete";

export default function useBookingCompletes(
  bookings: Booking[],
): BookingComplete[] {
  return bookings.map(useBookingComplete);
}
