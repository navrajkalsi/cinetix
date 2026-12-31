// Provides a layout for displaying details of a specific movie, location or format.
// Displays the matching bookings.

import { useLoaderData, useOutletContext } from "react-router";
import type { LoaderData, PageData } from "./types";
import type { OutletData } from "@/layouts/sidebar/types";
import { getPageData, narrowBookings } from "./utils";
import MovieDetails from "./components/MovieDetails";
import LocationDetails from "./components/LocationDetails";
import FormatDetails from "./components/FormatDetails";
import BookingCard from "./components/BookingCard";
import EmtpyBookings from "@/components/EmptyBookings";
import { mapsKey, tmdbBaseUrl, tmdbPosterSizes } from "@/constants";
import BookingDetails from "./components/BookingDetails";

export default function Details() {
  const { id }: LoaderData = useLoaderData();
  const outletData: OutletData = useOutletContext();
  const pageData = getPageData(id, outletData);
  const narrowedData = {
    ...outletData,
    filtered: {
      ...outletData.filtered,
      bookings: narrowBookings(pageData, outletData.filtered.bookings),
    },
  } satisfies OutletData;

  return (
    <div className="size-full flex p-12 gap-12 max-w-full max-h-full overflow-hidden">
      {getDetails(pageData, narrowedData)}
      {getPreview(pageData)}
    </div>
  );
}

function getDetails(pageData: PageData, outletData: OutletData) {
  const page = pageData.page;
  const bookings = outletData.filtered.bookings;

  return (
    <div className="size-full bg-transparent flex flex-col gap-8 font-heading">
      {page === "bookings" ? (
        <BookingDetails booking={pageData.data} />
      ) : (
        <>
          <div className="bg-foreground/5 backdrop-blur-sm rounded-10xl p-8 w-full flex flex-col gap-4">
            {page === "movies" && (
              <MovieDetails
                movie={pageData.data}
                bookings={bookings}
                {...outletData}
              />
            )}
            {page === "locations" && (
              <LocationDetails
                location={pageData.data}
                bookings={bookings}
                {...outletData}
              />
            )}
            {page === "formats" && (
              <FormatDetails
                format={pageData.data}
                bookings={bookings}
                {...outletData}
              />
            )}
          </div>

          <div className="bg-foreground/5 backdrop-blur-sm rounded-10xl py-8 px-4 size-full overflow-hidden">
            {
              // make sure the scrollbar starts in the inner container
            }
            <div className="bg-transparent size-full overflow-y-auto px-4 gap-8 flex flex-col">
              {bookings.length > 0 ? (
                bookings.map((booking, i) => (
                  <BookingCard booking={booking} key={i} {...outletData} />
                ))
              ) : (
                <EmtpyBookings {...outletData} />
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function getPreview(pageData: PageData) {
  // the first div will shrink in width to maintain ratio, but will lose the ratio when h is much more than width
  // in that case the w will be capped at 40%
  // but then the inner div will take over and scale its height to maintain the aspect ratio

  return (
    <div className="aspect-2/3 max-w-2/5 h-full w-auto flex items-center">
      {pageData.page === "bookings" && (
        <div className="shadow-booking-card aspect-2/3 w-full h-auto rounded-10xl overflow-auto">
          <img
            loading="lazy"
            className="size-full pointer-events-none"
            src={
              tmdbBaseUrl + tmdbPosterSizes[5] + pageData.data.movie.poster_path
            }
          />
        </div>
      )}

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
