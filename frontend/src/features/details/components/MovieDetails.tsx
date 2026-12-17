import { FilterText } from "@/components/FilterText";
import type { BookingFull } from "@/features/bookings/types";
import type { Movie } from "@/features/movies/types";
import type { FiltersFull } from "@/layouts/sidebar/types";
import { parseDate } from "@/utils";
import { format } from "date-fns";
import { DotIcon, ExternalLinkIcon } from "lucide-react";
import { Link } from "react-router";

interface Props {
  movie: Movie;
  bookings: BookingFull[];
  filters: FiltersFull;
}

export default function MovieDetails({ movie, bookings, filters }: Props) {
  const empty = bookings.length === 0;
  const multiple = bookings.length > 1;

  return (
    <>
      <Link
        className="text-5xl link inline-flex items-center gap-3"
        to={
          movie.homepage
            ? movie.homepage
            : new URL(
              `https://www.themoviedb.org/movie/${movie.external_id}`,
            ).toString()
        }
      >
        {movie.name} <ExternalLinkIcon className="h-auto w-1em" />
      </Link>

      <div className="text-muted-foreground flex gap-1">
        {movie.release_date && (
          <>
            {format(parseDate(movie.release_date), "MMM y")}
            {(!empty || movie.runtime) && <DotIcon />}
          </>
        )}

        {movie.runtime && (
          <>
            {movie.runtime / 60 > 1
              ? `${Math.trunc(movie.runtime / 60)}h ${movie.runtime % 60}m`
              : `${movie.runtime}m`}
            {!empty && <DotIcon />}
          </>
        )}

        {!empty && (
          <>
            Seen {bookings.length} time{multiple && "s"}
            {filters.location && (
              <FilterText filter="location" data={filters.location.name} />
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
