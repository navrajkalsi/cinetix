import { useLoaderData, type LoaderFunctionArgs } from "react-router";
import { parseISO } from "date-fns";
import BookingCard from "@/components/BookingCard";
import useBookingComplete from "@/hooks/useBookingCompelete";
import { FilterText } from "@/components/FilterText";
import EmtpyBookings from "@/components/EmptyBookings";
import { useEffect, useRef } from "react";
import { Separator } from "@/components/ui/separator";
import { QueryClient, queryOptions } from "@tanstack/react-query";
import api from "@/api/api";
import type { Booking, BookingsParams } from "@/models/bookings";
import { BookingsFilters, parseFilters, type Filters } from "@/filters";

const today = new Date();

const toSearchParams = (model: BookingsParams) => {
  const params = new URLSearchParams();
  if (model.year !== undefined) params.set("year", String(model.year));
  if (model.movieId !== undefined)
    params.set("movie_id", String(model.movieId));
  if (model.locationId !== undefined)
    params.set("location_id", String(model.locationId));
  if (model.formatId !== undefined)
    params.set("format_id", String(model.formatId));
  if (model.includeFuture !== undefined)
    params.set("include_future", String(model.includeFuture));
  return params;
};

const query = (params: BookingsParams) =>
  queryOptions({
    queryKey: ["bookings", params] as const,
    queryFn: async ({ signal }): Promise<Booking[]> => {
      const searchParams = toSearchParams(params);
      const res = await api("/bookings/?" + searchParams.toString(), {
        signal,
      });
      if (!res.ok) {
        throw new Error(`Failed to fetch bookings: ${res.statusText}`);
      }
      return await res.json();
    },
  });

interface LoaderData {
  bookings: Booking[];
  filters: Omit<Filters, "movieId">;
  // do the bookings also contain bookings for following years
  // this will be only true for current year
  future: boolean;
}

export const loader =
  (queryClient: QueryClient) =>
    async ({ request }: LoaderFunctionArgs) => {
      const filters = parseFilters(
        new URL(request.url).searchParams,
        BookingsFilters,
      );

      // if no year is requested, show future bookings with current year
      // no future bookings are shown if the year is requested specifically
      const future = filters.year ? false : true;
      const bookingsParams: BookingsParams = {
        ...filters,
        includeFuture: future,
        year: filters.year ?? today.getFullYear(),
      };

      const cached = queryClient.getQueryData(query(bookingsParams).queryKey);
      return {
        bookings: cached ?? (await queryClient.query(query(bookingsParams))),
        filters,
        future,
      } as LoaderData;
    };

export default function Bookings() {
  // bookings fetched during routing
  const { bookings, filters, future }: LoaderData = useLoaderData();
  const list = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (list.current) list.current.scrollLeft = 0;
  }, [bookings, filters]);

  if (!bookings.length)
    return <EmtpyBookings filters={filters} future={future} />;

  const upcomingBookings = future
    ? bookings
      .filter((booking) => parseISO(booking.date) > new Date())
      .map(useBookingComplete)
    : [],
    recentBookings = future
      ? bookings
        .filter((booking) => parseISO(booking.date) <= new Date())
        .map(useBookingComplete)
      : bookings.map(useBookingComplete);

  const handleWheel = (e: React.WheelEvent<HTMLElement>) =>
    (e.currentTarget.scrollLeft += e.deltaY);

  return (
    <div className="size-full flex flex-col overflow-auto justify-center">
      <div className="font-heading m-8 text-xl flex justify-between items-center">
        <span>
          {future ? "Upcoming and recent bookings " : "Bookings "}
          <FilterText
            filter="year-booking"
            data={filters.year ?? today.getFullYear()}
          />
          <FilterText filter="locationId" data={filters.locationId} />
          <FilterText filter="formatId" data={filters.formatId} />
        </span>

        <span className="font-heading text-5xl font-extrabold relative group">
          Cinetix
          <span className="text-accent ml-0.5">.</span>
          <div className="absolute w-full h-1.25 -bottom-2 bg-accent rounded-full duration-300 group-hover:w-0 animate-grow" />
        </span>
      </div>

      <div
        className="size-full overflow-x-scroll overflow-y-hidden flex gap-8"
        onWheel={handleWheel}
        ref={list}
      >
        {upcomingBookings.length > 0 && (
          <div className="w-fit h-full flex pb-20 p-10 gap-15">
            {upcomingBookings.map((booking) => (
              <BookingCard booking={booking} key={booking.id} ringGlow visit />
            ))}
          </div>
        )}

        {upcomingBookings.length > 0 && recentBookings.length > 0 && (
          <Separator orientation="vertical" className="w-1 mb-16 mt-4" />
        )}

        <div className="w-fit h-full flex pb-20 p-10 gap-15">
          {recentBookings.map((booking) => (
            <BookingCard booking={booking} key={booking.id} visit />
          ))}
        </div>
      </div>
    </div>
  );
}
