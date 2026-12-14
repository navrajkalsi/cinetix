import { useLoaderData, useOutletContext } from "react-router";
import { useEffect, useRef } from "react";
import type { LoaderData } from "./types";
import type { FiltersFull } from "@/layouts/sidebar/types";
import useFilters from "@/hooks/useFilters";
import EmtpyBookings from "./components/EmptyBookings";
import { parseISO } from "date-fns";
import { FilterText } from "@/components/FilterText";
import { Separator } from "@/components/ui/separator";
import BookingCard from "./components/BookingCard";

const today = new Date();

// The filtering is done in not done in the loader as we need access to parsed filters which the
// sidebar parent layout provides via an OutletContext
export default function Bookings() {
  const { bookings }: LoaderData = useLoaderData();
  const filters: FiltersFull = useOutletContext();
  const list = useRef<HTMLDivElement | null>(null);
  // are future bookings included
  const future = !filters.year;

  const filtered = useFilters(bookings, filters, "Bookings", future);

  // reset scroll on bookings and filters change
  useEffect(() => {
    if (list.current) list.current.scrollLeft = 0;
  }, [bookings, filters]);

  if (!filtered.length)
    return (
      <EmtpyBookings filters={filters} future={future} activePage="Bookings" />
    );

  // separate out filtered bookings
  const upcomingBookings = future
    ? filtered.filter((booking) => parseISO(booking.date) > today)
    : [],
    recentBookings = future
      ? filtered.filter((booking) => parseISO(booking.date) <= today)
      : filtered;

  const handleWheel = (e: React.WheelEvent<HTMLElement>) =>
    (e.currentTarget.scrollLeft += e.deltaY);

  return (
    <div className="size-full flex flex-col overflow-auto justify-center">
      <div className="font-heading m-8 text-xl flex justify-between items-center">
        <span>
          {future ? "Upcoming and recent bookings " : "Bookings "}
          <FilterText
            filter="yearBooking"
            data={filters.year ?? today.getFullYear()}
          />
          {filters.location && (
            <FilterText filter="location" data={filters.location.name} />
          )}
          {filters.format && (
            <FilterText filter="format" data={filters.format.name} />
          )}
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
