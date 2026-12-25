import { useOutletContext } from "react-router";
import { useEffect, useRef } from "react";
import { FilterText } from "@/components/FilterText";
import { Separator } from "@/components/ui/separator";
import BookingCard from "./components/BookingCard";
import { today } from "@/constants";
import type { OutletData } from "@/layouts/sidebar/types";
import EmtpyBookings from "@/components/EmptyBookings";

// The filtering is done in not done in the loader as we need access to parsed filters which the
// sidebar parent layout provides via an OutletContext
export default function Bookings() {
  const { filters, bookings }: OutletData = useOutletContext();
  const list = useRef<HTMLDivElement | null>(null);
  const showUpcoming = !filters.year || filters.year === today.getFullYear();

  // reset scroll on filters change
  useEffect(() => {
    if (list.current) list.current.scrollLeft = 0;
  }, [filters]);

  if (!bookings.length)
    return <EmtpyBookings filters={filters} activePage="bookings" />;

  // separate out filtered bookings
  const upcomingBookings = showUpcoming
    ? bookings.filter((booking) => booking.date > today)
    : [],
    recentBookings = showUpcoming
      ? bookings.filter((booking) => booking.date <= today)
      : bookings;

  const handleWheel = (e: React.WheelEvent<HTMLElement>) =>
    (e.currentTarget.scrollLeft += e.deltaY);

  return (
    <div className="size-full flex flex-col overflow-auto justify-center">
      <div className="font-heading m-8 text-xl flex justify-between items-center">
        <span>
          Bookings
          {filters.year && (
            <FilterText
              filter="yearBooking"
              data={
                filters.year === today.getFullYear()
                  ? `${filters.year} & upcoming`
                  : filters.year
              }
            />
          )}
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
