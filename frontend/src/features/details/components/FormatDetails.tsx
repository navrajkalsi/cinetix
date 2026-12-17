import { FilterText } from "@/components/FilterText";
import type { BookingFull } from "@/features/bookings/types";
import type { Format } from "@/features/formats/types";
import type { FiltersFull } from "@/layouts/sidebar/types";

interface Props {
  format: Format;
  bookings: BookingFull[];
  filters: FiltersFull;
}

export default function FormatDetails({ format, bookings, filters }: Props) {
  const empty = bookings.length === 0;
  const multiple = bookings.length > 1;

  return (
    <>
      <div className="text-5xl">{format.name}</div>

      {!empty && (
        <div className="text-muted-foreground">
          Experienced {bookings.length} time{multiple && "s"}
          {filters.year && <FilterText filter="year" data={filters.year} />}
          {filters.movie && (
            <FilterText filter="movie" data={filters.movie.name} />
          )}
          {filters.location && (
            <FilterText filter="location" data={filters.location.name} />
          )}
        </div>
      )}
    </>
  );
}
