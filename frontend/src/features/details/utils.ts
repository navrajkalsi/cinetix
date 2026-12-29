import type { OutletData } from "@/layouts/sidebar/types";
import type { PageData } from "./types";
import type { BookingFull } from "../bookings/types";

function find<T extends { id: number }>(id: number, values: T[]) {
  const res = values.find((v) => v.id === id);
  if (res) return res;
  throw Error("Entity not found in the supplied array."); // logic error
}

export function getPageData(id: number, filteredData: OutletData) {
  switch (filteredData.activePage) {
    case "bookings":
      return {
        page: "bookings",
        data: find(id, filteredData.bookings),
      } satisfies PageData;
    case "movies":
      return {
        page: "movies",
        data: find(id, filteredData.movies),
      } satisfies PageData;
    case "locations":
      return {
        page: "locations",
        data: find(id, filteredData.locations),
      } satisfies PageData;
    case "formats":
      return {
        page: "formats",
        data: find(id, filteredData.formats),
      } satisfies PageData;
  }
  throw new Error(
    `Invalid path for details, activating page: ${filteredData.activePage}`,
  );
}

export function narrowBookings(pageData: PageData, bookings: BookingFull[]) {
  switch (pageData.page) {
    case "bookings":
      return bookings;
    case "movies":
      return bookings.filter(
        (booking) => booking.movie_id === pageData.data.id,
      );
    case "locations":
      return bookings.filter(
        (booking) => booking.location_id === pageData.data.id,
      );
    case "formats":
      return bookings.filter(
        (booking) => booking.format_id === pageData.data.id,
      );
  }
  throw new Error(
    `Invalid path for details, activating page: ${pageData.page}`,
  );
}
