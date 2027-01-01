import { Link, useNavigate } from "react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Item, ItemDescription, ItemTitle } from "@/components/ui/item";
import { Link2Icon } from "lucide-react";
import { cn } from "cn";
import { formatDate, formatTime } from "@/utils";
import type { BookingFull } from "../types";
import { tmdbBaseUrl, tmdbPosterSizes } from "@/constants";

interface Props {
  booking: BookingFull;
  // should the card content be visible
  // on true, card content is always visible
  // on false, card content is never visible
  // on undefined, card content is visible on hover only
  contentVisible?: boolean;
  // scale up on hover
  hoverScale?: boolean;
  // box shadow around the card
  shadow?: boolean;
  // add ring around the card
  ringGlow?: boolean;
  // visit booking page on click
  // and other respective fields
  visit?: boolean;
  className?: string;
}

export default function BookingCard({
  booking,
  contentVisible,
  hoverScale = true,
  shadow = false,
  ringGlow = false,
  visit = false,
  className,
}: Props) {
  const bg = tmdbBaseUrl + tmdbPosterSizes[5] + booking.movie.poster_path;
  const navigate = useNavigate();
  const handleClick = () => visit && navigate(`/bookings/${booking.id}`);

  return (
    <Card
      className={cn(
        "group h-full aspect-2/3 bg-cover bg-center max-w-full rounded-10xl justify-end p-0 duration-500 [content-visibility:auto] relative overflow-hidden",
        hoverScale && "hover:scale-105",
        shadow && "shadow-booking-card",
        ringGlow &&
        "border-muted-foreground/50 border-0 outline-5 outline-foreground/50 outline-offset-5 shadow-booking-card-light",
        visit &&
        "cursor-pointer focus-visible:ring-4 focus-visible:ring-accent",
        className,
      )}
      tabIndex={visit ? 0 : undefined}
      onKeyDown={(e) => {
        if (e.key === "Enter" && e.target === e.currentTarget) handleClick();
      }}
      onClick={handleClick}
    >
      <img
        src={bg}
        aria-hidden
        loading="lazy"
        decoding="async"
        className="absolute inset-0 size-full object-cover rounded-[inherit] pointer-events-none"
      />
      {contentVisible !== false && (
        <CardContent
          className={cn(
            "bg-background/55 w-full rounded-[inherit] backdrop-blur-md p-5 z-10 motion-safe:duration-300 flex flex-col gap-2",
            contentVisible !== true && "translate-y-full",
            contentVisible === undefined &&
            "group-hover:translate-y-0 group-focus-within:translate-y-0 [@media(hover:none)]:translate-y-0",
          )}
        >
          {getItem(
            booking.movie.name,
            "Movie",
            visit ? `/movies/${booking.movie.id}` : undefined,
          )}
          {getItem(
            booking.location.name,
            "Location",
            visit ? `/locations/${booking.location.id}` : undefined,
          )}
          {getItem(
            booking.format.name,
            "Format",
            visit ? `/formats/${booking.format.id}` : undefined,
          )}
          {getItem(formatDate(booking.date), "Date")}
          {booking.time && getItem(formatTime(booking.time), "Time")}
          {booking.price && getItem(`$${booking.price}`, "Price")}
          {booking.seats.length > 0 &&
            getItem(booking.seats.join(", "), "Seats")}
        </CardContent>
      )}
    </Card>
  );
}

function getItem(title: string, description: string, link?: string) {
  return (
    <Item className="flex flex-row justify-between font-heading items-center gap-2.5">
      <ItemDescription className="font-semibold text-base w-fit shrink-0">
        {description}
      </ItemDescription>
      <ItemTitle className="text-base flex-1 text-right min-w-0 justify-end">
        {link ? (
          <Link
            to={link}
            className="link inline-flex items-center justify-end flex-wrap gap-2 text-base/relaxed"
            onClick={(e) => e.stopPropagation()}
          >
            {title} <Link2Icon className="size-4" />
          </Link>
        ) : (
          <>{title}</>
        )}
      </ItemTitle>
    </Item>
  );
}
