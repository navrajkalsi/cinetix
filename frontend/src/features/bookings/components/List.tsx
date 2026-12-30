import { today } from "@/constants";
import type { BookingFull } from "../types";
import { useRef } from "react";
import BookingCard from "./BookingCard";
import { Separator } from "@/components/ui/separator";

interface Props {
  bookings: BookingFull[];
  showUpcoming: boolean;
}

export default function List({ bookings, showUpcoming }: Props) {
  const list = useRef<HTMLDivElement | null>(null);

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
    <div
      className="size-full overflow-x-scroll overflow-y-hidden flex gap-8"
      onWheel={handleWheel}
      ref={list}
    >
      {upcomingBookings.length > 0 && (
        <div className="w-fit h-full flex pb-20 p-10 gap-15">
          {upcomingBookings.map((booking) => (
            <BookingCard
              booking={booking}
              key={booking.id}
              ringGlow
              visit
              shadow
            />
          ))}
        </div>
      )}

      {upcomingBookings.length > 0 && recentBookings.length > 0 && (
        <Separator orientation="vertical" className="w-1 mb-16 mt-4" />
      )}

      <div className="w-fit h-full flex pb-20 p-10 gap-15">
        {recentBookings.map((booking) => (
          <BookingCard booking={booking} key={booking.id} visit shadow />
        ))}
      </div>
    </div>
  );
}
