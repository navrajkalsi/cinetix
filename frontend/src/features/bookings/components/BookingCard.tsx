import { Link, useNavigate } from "react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Item, ItemDescription, ItemTitle } from "@/components/ui/item";
import {
  CloudCogIcon,
  Link2Icon,
  UserPenIcon,
  UserPlusIcon,
} from "lucide-react";
import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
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
        "border-muted-foreground/50 border-0 outline-5 outline-foreground/50 outline-offset-5",
        visit && "cursor-pointer",
        className,
      )}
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
            "bg-background/55 w-full rounded-10xl backdrop-blur-sm py-5 z-10 duration-300 flex flex-col",
            contentVisible !== true && "translate-y-full",
            contentVisible === undefined && "group-hover:translate-y-0",
          )}
        >
          {getItem(
            booking.movie.name,
            "Movie",
            visit ? `/movies/${booking.movie_id}` : undefined,
          )}
          {getItem(
            booking.location.name,
            "Location",
            visit ? `/locations/${booking.location_id}` : undefined,
          )}
          {getItem(
            booking.format.name,
            "Format",
            visit ? `/formats/${booking.format_id}` : undefined,
          )}
          {getItem(formatDate(booking.date), "Date")}
          {booking.time && getItem(formatTime(booking.time), "Time")}
          {booking.price && getItem(`$${booking.price}`, "Price")}
          {booking.external_id && getItem(booking.external_id, "Booking ID")}
          {booking.seats.length > 0 &&
            getItem(booking.seats.join(", "), "Seats")}

          <Tooltip>
            <TooltipTrigger
              render={
                <Badge variant="outline" className="self-center">
                  {booking.source === "auto" && (
                    <>
                      <CloudCogIcon data-icon="inline-start" /> Auto generated
                    </>
                  )}
                  {booking.source === "manual" && (
                    <>
                      <UserPlusIcon data-icon="inline-start" /> User created
                    </>
                  )}
                  {booking.source === "auto_edit" && (
                    <>
                      <UserPenIcon data-icon="inline-start" /> Auto generated,
                      with user edits
                    </>
                  )}
                </Badge>
              }
            />

            <TooltipContent side="top" className="text-center">
              {booking.source === "auto" &&
                "This booking was generated automatically from email."}
              {booking.source === "manual" &&
                "This booking was created manually by the user."}
              {booking.source === "auto_edit" &&
                "Originally this booking was generated automatically, but the user has made some edits."}
            </TooltipContent>
          </Tooltip>
        </CardContent>
      )}
    </Card>
  );
}
