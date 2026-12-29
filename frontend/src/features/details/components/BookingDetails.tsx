import { Button } from "@/components/ui/button";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { Separator } from "@/components/ui/separator";
import { mutations } from "@/features/bookings/mutations";
import type { BookingFull } from "@/features/bookings/types";
import { formatDate, formatTime } from "@/utils";
import { useMutation } from "@tanstack/react-query";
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
import { Link, useNavigate } from "react-router";

interface Props {
  booking: BookingFull;
}

export default function BookingDetails({ booking }: Props) {
  const navigate = useNavigate();
  const mutation = useMutation({
    ...mutations.delete,
    onSuccess: async (_, __, ___, context) => {
      context.client.removeQueries({ queryKey: ["bookings"] });
    },
  });
  const handleDelete = () => {
    mutation.mutate(booking.id);
    navigate(-1);
  };

  return (
    <>
      <div className="bg-foreground/5 backdrop-blur-sm rounded-10xl p-8 w-full flex flex-col gap-4">
        <div className="font-heading flex flex-col gap-12 items-center justify-evenly">
          {getHeaderLink(booking.movie.name, `/movies/${booking.movie.id}`)}
          {getHeaderLink(
            booking.location.name,
            `/locations/${booking.location.id}`,
          )}
          {getHeaderLink(booking.format.name, `/formats/${booking.format.id}`)}
        </div>
      </div>

      <div className="bg-foreground/5 backdrop-blur-sm rounded-10xl p-8 w-full flex flex-col gap-4">
        <div className="w-full grid grid-cols-2 gap-8 mb-auto ">
          {getCardItem(formatDate(booking.date), "Date", CalendarDaysIcon)}
          {booking.time &&
            getCardItem(formatTime(booking.time), "Time", Clock2Icon)}
          {booking.seats.length > 0 &&
            getCardItem(booking.seats.join(", "), "Seats", ArmchairIcon)}
          {booking.price &&
            getCardItem(`$ ${booking.price}`, "Price", ReceiptIcon)}
          {booking.external_id &&
            getCardItem(booking.external_id, "Booking ID", IdCardIcon)}
        </div>

        <Separator className="h-0.75 my-5" />

        <div className="w-full flex justify-evenly items-center">
          <Button
            variant="destructive"
            className="text-xl p-6"
            onClick={handleDelete}
          >
            Delete
            <TrashIcon data-icon="inline-end" className="size-5" />
          </Button>
        </div>
      </div>
    </>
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
