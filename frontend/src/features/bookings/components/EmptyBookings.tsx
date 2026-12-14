import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { TrashIcon } from "lucide-react";
import { FilterText } from "@/components/FilterText";
import {
  PageFilters,
  type FiltersFull,
  type Page,
} from "@/layouts/sidebar/types";

interface Props {
  // Active filters.
  filters: FiltersFull;
  // Does the page show future bookings.
  future?: boolean;
  // Active page for choosing valid filters.
  activePage: Page;
}

export default function EmtpyBookings({
  filters,
  future = false,
  activePage,
}: Props) {
  const year =
    filters.year !== undefined ? filters.year : new Date().getFullYear();
  const validFilters = PageFilters[activePage];

  return (
    <Empty className="border border-dashed size-fit m-auto flex-initial bg-background/80">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <TrashIcon />
        </EmptyMedia>

        <EmptyTitle>Houseempty!</EmptyTitle>

        <EmptyDescription>
          No {future && "upcoming or recent"} bookings found
          {validFilters.includes("year") && (
            <FilterText filter="yearBooking" data={year} />
          )}
          {validFilters.includes("movie") && filters.movie && (
            <FilterText filter="movie" data={filters.movie.name} />
          )}
          {validFilters.includes("location") && filters.location && (
            <FilterText filter="location" data={filters.location.name} />
          )}
          {validFilters.includes("format") && filters.format && (
            <FilterText filter="format" data={filters.format.name} />
          )}
        </EmptyDescription>
      </EmptyHeader>

      <EmptyContent>Try changing the filters</EmptyContent>
    </Empty>
  );
}
