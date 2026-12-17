import { FilterText } from "@/components/FilterText";
import type { BookingFull } from "@/features/bookings/types";
import type { Location } from "@/features/locations/types";
import type { FiltersFull } from "@/layouts/sidebar/types";
import { DotIcon, ExternalLinkIcon } from "lucide-react";
import { Link } from "react-router";

interface Props {
  location: Location;
  bookings: BookingFull[];
  filters: FiltersFull;
}

export default function LocationDetails({
  location,
  bookings,
  filters,
}: Props) {
  const empty = bookings.length === 0;
  const multiple = bookings.length > 1;

  return (
    <>
      <Link
        className="text-5xl link inline-flex items-center gap-3"
        to={new URL(
          `https://www.google.com/maps/search/?api=1&query=${location.name}&query_place_id=${location.external_id}`,
        ).toString()}
      >
        {location.name} <ExternalLinkIcon className="h-auto w-1em" />
      </Link>

      <div className="text-muted-foreground flex gap-1">
        <div>{location.address}</div>
        {!empty && (
          <>
            <DotIcon />
            Visited {bookings.length} time{multiple && "s"}
            {filters.year && <FilterText filter="year" data={filters.year} />}
            {filters.movie && (
              <FilterText filter="movie" data={filters.movie.name} />
            )}
            {filters.format && (
              <FilterText filter="format" data={filters.format.name} />
            )}
          </>
        )}
      </div>
    </>
  );
}
