import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Props, StatsFull } from "../types";
import { Separator } from "@/components/ui/separator";
import Bold from "@/components/Bold";
import {
  DollarSignIcon,
  EyeIcon,
  FilmIcon,
  HourglassIcon,
  MapPinCheckIcon,
  ProjectorIcon,
  type LucideIcon,
} from "lucide-react";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/ui/item";

export default function OverviewSlide({ stats }: Props) {
  return (
    <Card className="size-full [--card-spacing:--spacing(6)]">
      <CardHeader>
        <CardTitle className="flex items-center justify-center">
          <span className="font-heading text-2xl text-center relative group">
            {stats.year ? (
              <>
                Your <Bold>{stats.year}</Bold> at the movies
              </>
            ) : (
              "You at the movies"
            )}
            <div className="absolute w-full h-1 -bottom-1.5 bg-accent rounded-full duration-200 group-hover:w-0 animate-grow" />
          </span>
        </CardTitle>
      </CardHeader>

      <Separator className="h-0.5" />

      <CardContent className="grid grid-cols-3 gap-5 grow">
        {gridItem(stats.bookings, EyeIcon, "Total visits")}
        {gridItem(stats.movies, FilmIcon, "Movies watched")}
        {gridItem(stats.locations, MapPinCheckIcon, "Locations visited")}
        {gridItem(stats.formats, ProjectorIcon, "Formats experienced")}
        {totalTime(stats)}
        {totalCost(stats)}
      </CardContent>

      <Separator className="h-0.5" />

      <CardFooter className="justify-center italic">
        Swipe to next slides to discover more!
      </CardFooter>
    </Card>
  );
}

function gridItem(
  title: string | number,
  Icon: LucideIcon,
  desc: string,
  note?: string,
) {
  return (
    <Item variant="outline">
      <ItemContent className="flex-col size-full justify-between p-2">
        <ItemTitle className="self-end text-5xl font-bold font-heading text-right">
          {title}
        </ItemTitle>
        <ItemDescription className="flex flex-col gap-2">
          <div className="inline-flex w-full justify-end items-center font-semibold">
            <Icon className="size-4.5 mr-1" />
            {desc}
            {note && <span className="text-destructive ml-0.5">*</span>}
          </div>
          {note && <div className="text-xs self-end text-right">{note}</div>}
        </ItemDescription>
      </ItemContent>
    </Item>
  );
}

// adds avg runtime to bookings with missing runtime
// converts time to a formated string
function totalTime(stats: StatsFull) {
  const avgRuntime = 110; // avg runtime of a movie to add for unaccounted for movies

  if (!stats.bookings_without_minutes)
    // just format and return grid item
    return gridItem(
      stats.minutes / 60 > 1
        ? `${Math.trunc(stats.minutes / 60)}h ${stats.minutes % 60}m`
        : `${stats.minutes}m`,
      HourglassIcon,
      "Time spent",
    );

  const final = stats.minutes + stats.bookings_without_minutes * avgRuntime;

  return gridItem(
    final / 60 > 1 ? `${Math.trunc(final / 60)}h ${final % 60}m` : `${final}m`,
    HourglassIcon,
    "Time spent",
    `Adjusted for ${stats.bookings_without_minutes} booking${stats.bookings_without_minutes > 1 ? "s" : ""} without runtime using average runtime of ${avgRuntime}m per movie.`,
  );
}

function totalCost(stats: StatsFull) {
  const avgTicket = 12.5;

  if (!stats.bookings_without_cost)
    return gridItem("$" + stats.cost, DollarSignIcon, "Cost");

  const final = Number(stats.cost) + stats.bookings_without_cost * avgTicket;

  return gridItem(
    "$" + final,
    DollarSignIcon,
    "Cost",
    `Adjusted for ${stats.bookings_without_cost} booking${stats.bookings_without_cost > 1 ? "s" : ""} without cost using average cost of $${avgTicket} per ticket.`,
  );
}
