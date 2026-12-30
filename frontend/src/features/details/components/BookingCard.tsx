import { Link, useNavigate } from "react-router";
import {
  ArmchairIcon,
  CalendarDaysIcon,
  Clock2Icon,
  FilmIcon,
  MapPinIcon,
  ReceiptIcon,
  VideoIcon,
  type LucideIcon,
} from "lucide-react";
import { formatDate, formatTime } from "@/utils";
import { Fragment } from "react/jsx-runtime";
import type { BookingFull } from "@/features/bookings/types";
import type { FiltersFull, Page } from "@/layouts/sidebar/types";
import { tmdbBaseUrl, tmdbPosterSizes } from "@/constants";

interface Props {
  booking: BookingFull;
  // what page are the bookings being shown for
  activePage: Page;
  // further fields to hide, in addition to primary from active filters
  filters: FiltersFull;
}

export default function BookingCard({ booking, activePage, filters }: Props) {
  const navigate = useNavigate();
  const handleClick = () => navigate(`/bookings/${booking.id}`);

  const movie = booking.movie;
  const location = booking.location;
  const format = booking.format;

  // blank labels to render at end to maintain consistent height of the item
  let blanks = 0;

  const incrementBlanks = () => {
    blanks++;
    return <></>;
  };

  return (
    <div
      className="bg-background/80 rounded-5xl flex gap-4 p-4 h-fit m-1 max-w-full duration-300 hover:scale-102 cursor-pointer"
      onClick={handleClick}
    >
      {activePage !== "movies" && (
        <div
          className="aspect-2/3 rounded-xl max-h-full h-full w-auto bg-center bg-cover"
          style={{
            backgroundImage: `url(${tmdbBaseUrl + tmdbPosterSizes[1] + movie.poster_path})`,
          }}
          aria-hidden
        />
      )}

      <div className="flex flex-col gap-5 p-2.5 w-full min-w-0 h-fit max-w-full">
        <div className="text-xl flex items-center min-w-0 w-full overflow-hidden gap-2.5">
          {activePage !== "movies" &&
            !filters.movie &&
            linkIcon(movie.name, `/movies/${movie.id}`, VideoIcon)}
          {activePage !== "locations" &&
            !filters.location &&
            linkIcon(location.name, `/locations/${location.id}`, MapPinIcon)}
          {activePage !== "formats" &&
            !filters.format &&
            linkIcon(format.name, `/formats/${format.id}`, FilmIcon)}
        </div>

        <div className="grid grid-cols-2 gap-3 text-muted-foreground">
          {labelIcon(formatDate(booking.date), CalendarDaysIcon)}

          {booking.time
            ? labelIcon(formatTime(booking.time), Clock2Icon)
            : incrementBlanks()}

          {booking.seats.length > 0
            ? labelIcon(booking.seats.join(", "), ArmchairIcon)
            : incrementBlanks()}

          {booking.price
            ? labelIcon("$" + booking.price, ReceiptIcon)
            : incrementBlanks()}

          {Array.from({ length: blanks }).map((_, i) => (
            <Fragment key={i}>{labelIcon()}</Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}

function linkIcon(label: string, link: string, icon: LucideIcon) {
  const Icon = icon;

  return (
    <Link
      to={link}
      className="link inline-flex items-center gap-2 min-w-0 flex-1 whitespace-nowrap overflow-hidden"
    >
      <Icon className="shrink-0" />
      <span className="truncate min-w-0">{label}</span>
    </Link>
  );
}

function labelIcon(label?: string, icon?: LucideIcon) {
  if (!label || !icon)
    return (
      <div className="invisible" aria-hidden>
        empty
      </div>
    );

  const Icon = icon;
  return (
    <div className="inline-flex items-center gap-2">
      <Icon className="size-4 shrink-0" /> {label}
    </div>
  );
}
