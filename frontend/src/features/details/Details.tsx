// Provides a layout for displaying details of a specific movie, location or format.
// Displays the matching bookings.

import { useLoaderData, useOutletContext } from "react-router";
import type { LoaderData, PageData } from "./types";
import type { FilteredData } from "@/layouts/sidebar/types";
import { getPageData, narrowBookings } from "./utils";
import MovieDetails from "./components/MovieDetails";
import LocationDetails from "./components/LocationDetails";
import FormatDetails from "./components/FormatDetails";
import Booking from "./components/Booking";
import EmtpyBookings from "@/components/EmptyBookings";
import { mapsKey, tmdbBaseUrl, tmdbPosterSizes } from "@/constants";

export default function Details() {
  const { id }: LoaderData = useLoaderData();
  const filteredData: FilteredData = useOutletContext();
  const pageData = getPageData(id, filteredData);
  const narrowedData = {
    ...filteredData,
    bookings: narrowBookings(pageData, filteredData.bookings),
  } satisfies FilteredData;

  return (
    <div className="size-full flex p-12 gap-12">
      {getDetails(pageData, narrowedData)}
      {getPreview(pageData)}
    </div>
  );
}

function getDetails(pageData: PageData, filteredData: FilteredData) {
  const page = pageData.page;
  const bookings = filteredData.bookings;

  return (
    <div className="size-full bg-transparent flex flex-col gap-8 font-heading">
      <div className="bg-foreground/5 backdrop-blur-sm rounded-10xl p-8 w-fit flex flex-col gap-4">
        {page === "movies" && (
          <MovieDetails movie={pageData.data} {...filteredData} />
        )}
        {page === "locations" && (
          <LocationDetails location={pageData.data} {...filteredData} />
        )}
        {page === "formats" && (
          <FormatDetails format={pageData.data} {...filteredData} />
        )}
      </div>

      <div className="bg-foreground/5 backdrop-blur-sm rounded-10xl py-8 px-4 size-full overflow-hidden">
        {
          // make sure the scrollbar starts in the inner container
        }
        <div className="bg-transparent size-full overflow-y-auto px-4 gap-8 flex flex-col">
          {bookings.length > 0 ? (
            bookings.map((booking, i) => (
              <Booking booking={booking} key={i} {...filteredData} />
            ))
          ) : (
            <EmtpyBookings {...filteredData} />
          )}
        </div>
      </div>
    </div>
  );
}

function getPreview(pageData: PageData) {
  // the first div will shrink in width to maintain ratio, but will lose the ratio when h is much more than width
  // in that case the w will be capped at 40%
  // but then the inner div will take over and scale its height to maintain the aspect ratio

  return (
    <div className="aspect-2/3 max-w-2/5 h-full w-auto flex items-center">
      {pageData.page === "movies" && (
        <div className="shadow-booking-card aspect-2/3 w-full h-auto rounded-10xl overflow-auto">
          <img
            loading="lazy"
            className="size-full pointer-events-none"
            src={tmdbBaseUrl + tmdbPosterSizes[5] + pageData.data.poster_path}
          />
        </div>
      )}

      {pageData.page === "locations" && (
        <div className="shadow-booking-card aspect-2/3 w-full h-auto rounded-10xl overflow-auto">
          <iframe
            loading="lazy"
            className="size-full"
            src={`https://www.google.com/maps/embed/v1/place?q=place_id:${pageData.data.external_id}&key=${mapsKey}`}
          />
        </div>
      )}

      {pageData.page === "formats" && (
        <div className="aspect-2/3 w-full h-auto rounded-10xl overflow-auto flex flex-col justify-evenly items-center">
          {pageData.data.name
            .toLowerCase()
            .split(" ")
            .map((format, i) => (
              <img
                key={i}
                loading="lazy"
                className="pointer-events-none max-h-1/4 w-full"
                src={`/${format}.svg`}
              />
            ))}
        </div>
      )}
    </div>
  );
}
