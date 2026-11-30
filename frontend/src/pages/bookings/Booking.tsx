import BookingCard from "@/components/BookingCard";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { Separator } from "@/components/ui/separator";
import useBookingComplete from "@/hooks/useBookingCompelete";
import type { LoaderData } from "@/loaders";
import { parseDate, parseTime } from "@/utils";
import {
  ArmchairIcon,
  CalendarDaysIcon,
  Clock2Icon,
  IdCardIcon,
  Link2Icon,
  ReceiptIcon,
  TrashIcon,
  type LucideIcon,
} from "lucide-react";
import { Link, useLoaderData } from "react-router";

export type BookingData = Extract<LoaderData, { path: "booking" }>;

function getCardItem(title: string, description: string, Icon: LucideIcon) {
  return (
    <Item variant="outline" className="h-fit">
      <ItemMedia variant="icon">
        <Icon />
      </ItemMedia>

      <ItemContent>
        <ItemDescription className="font-semibold text-base w-fit shrink-0">
          {description}
        </ItemDescription>

        <ItemTitle className="text-base flex-1 text-right min-w-0 justify-end">
          {title}
        </ItemTitle>
      </ItemContent>
    </Item>
  );
}

function getHeaderLink(data: string, link: string) {
  return (
    <Link
      to={link}
      className="link w-fit inline-flex justify-center items-center gap-2.5 text-5xl font-semibold text-center"
    >
      {data} <Link2Icon className="size-6" />
    </Link>
  );
}

export default function Booking() {
  const { booking }: BookingData = useLoaderData();
  const complete = useBookingComplete(booking);

  const movie = complete.movie;
  const location = complete.location;
  const format = complete.format;

  return (
    <div className="size-full flex p-12 gap-12">
      <div className="size-full rounded-10xl bg-foreground/5 backdrop-blur-sm p-10 gap-8 flex flex-col">
        <div className="font-heading flex flex-col gap-12 items-center justify-evenly">
          {getHeaderLink(movie.name, `/movies/${movie.id}`)}
          {getHeaderLink(location.name, `/locations/${location.id}`)}
          {getHeaderLink(format.name, `/formats/${format.id}`)}
        </div>

        <Separator className="h-0.75" />

        <div className="w-full grid grid-cols-2 gap-8 mb-auto">
          {getCardItem(parseDate(complete.date), "Date", CalendarDaysIcon)}
          {complete.time &&
            getCardItem(parseTime(complete.time), "Time", Clock2Icon)}
          {complete.seats.length > 0 &&
            getCardItem(complete.seats.join(", "), "Seats", ArmchairIcon)}
          {complete.price &&
            getCardItem(`$ ${complete.price}`, "Price", ReceiptIcon)}
          {complete.external_id &&
            getCardItem(complete.external_id, "Booking ID", IdCardIcon)}
        </div>

        <Separator className="h-0.75" />

        <div className="w-full flex justify-evenly items-center">
          <Button variant="destructive" className="text-xl p-6">
            Delete
            <TrashIcon data-icon="inline-end" className="size-5" />
          </Button>
        </div>
      </div>

      <div className="aspect-2/3 max-w-2/5 h-full w-auto flex items-center">
        <BookingCard
          booking={complete}
          contentVisible={false}
          hoverScale={false}
          className="w-full h-auto"
        />
      </div>
    </div>
  );
}
