import { useOutletContext } from "react-router";
import { FilterText } from "@/components/FilterText";
import { today } from "@/constants";
import type { OutletData } from "@/layouts/sidebar/types";
import Header from "@/components/Header";
import List from "./components/List";
import EmtpyBookings from "@/components/EmptyBookings";

// The filtering is done in the loader as we need access to parsed filters which the
// sidebar parent layout provides via an OutletContext
export default function Bookings() {
  const { filters, filtered }: OutletData = useOutletContext();
  const plural = filtered.bookings.length !== 1;
  const showUpcoming = !filters.year || filters.year >= today.getFullYear();

  return (
    <div className="size-full flex flex-col overflow-auto justify-center">
      <Header animate>
        {filtered.bookings.length || "No"}
        {filters.year ? " booking" : " upcoming & recent booking"}
        {plural ? "s " : " "}
        <FilterText
          filter="yearBooking"
          data={filters.year ?? today.getFullYear()}
        />
        {filters.location && (
          <FilterText filter="location" data={filters.location.name} />
        )}
        {filters.format && (
          <FilterText filter="format" data={filters.format.name} />
        )}
      </Header>

      {filtered.bookings.length ? (
        <List bookings={filtered.bookings} showUpcoming={showUpcoming} />
      ) : (
        <EmtpyBookings filters={filters} activePage="bookings" />
      )}
    </div>
  );
}
