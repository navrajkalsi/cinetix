import type { OutletData } from "@/layouts/sidebar/types";
import type { PageData } from "./types";
import type { BookingFull } from "../bookings/types";
import { findArrayStrict } from "@/utils";

export function getPageData(id: number, outletData: OutletData) {
  const unfiltered = outletData.unfiltered;

  switch (outletData.activePage) {
    case "bookings":
      return {
        page: "bookings",
        data: findArrayStrict(id, unfiltered.bookings),
      } satisfies PageData;
    case "movies":
      return {
        page: "movies",
        data: findArrayStrict(id, unfiltered.movies),
      } satisfies PageData;
    case "locations":
      return {
        page: "locations",
        data: findArrayStrict(id, unfiltered.locations),
      } satisfies PageData;
    case "formats":
      return {
        page: "formats",
        data: findArrayStrict(id, unfiltered.formats),
      } satisfies PageData;
  }
  throw new Error(
    `Invalid path for details, activating page: ${outletData.activePage}`,
  );
}

export function narrowBookings(pageData: PageData, bookings: BookingFull[]) {
  switch (pageData.page) {
    case "bookings":
      return bookings;
    case "movies":
      return bookings.filter(
        (booking) => booking.movie.id === pageData.data.id,
      );
    case "locations":
      return bookings.filter(
        (booking) => booking.location.id === pageData.data.id,
      );
    case "formats":
      return bookings.filter(
        (booking) => booking.format.id === pageData.data.id,
      );
  }
  throw new Error(
    `Invalid path for details, activating page: ${pageData.page}`,
  );
}
