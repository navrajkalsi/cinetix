import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  ChartSplineIcon,
  CircleUserIcon,
  FunnelIcon,
  PlusIcon,
  SidebarIcon,
} from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import {
  PageFilters,
  PageKeys,
  Pages,
  type Filter,
  type FilteredData,
  type Filters,
  type LoaderData,
  type Page,
} from "../types";
import YearFilter from "./YearFilter";
import FormatFilter from "./FormatFilter";
import Stats from "@/features/stats/Stats";
import { useNavigate, type NavigateFunction } from "react-router";
import ComboboxFilter from "./ComboboxFilter";
import { capitalize } from "@/utils";

export default function FiltersSidebar({
  user,
  statsFull,
  filteredData,
}: LoaderData) {
  const { open, setOpen, toggleSidebar } = useSidebar();
  const [statsOpen, setStatsOpen] = useState(false);
  const navigate = useNavigate();
  const activePage = filteredData.activePage;
  const filters = filteredData.filters;

  return (
    <>
      <Sidebar variant="floating" collapsible="icon">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={toggleSidebar}
                tooltip="Toggle Sidebar"
              >
                <SidebarIcon />
                <span>Collapse Sidebar</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>

        <SidebarContent className="gap-5">
          {pagesGroup(navigate, activePage)}
          <SidebarSeparator className="bg-muted-foreground h-0.5 rounded-full" />
          {filtersGroup(filteredData, navigate, open, setOpen)}
        </SidebarContent>

        <SidebarFooter>
          <SidebarMenu>
            {activePage === "bookings" && (
              <>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    tooltip="Create new booking"
                    onClick={() => navigate("/add")}
                  >
                    <PlusIcon />
                    <span>Add Booking</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    tooltip={`Stats for ${filters.year ?? "all years"}`}
                    onClick={() => setStatsOpen(true)}
                  >
                    <ChartSplineIcon />
                    <span>Stats</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </>
            )}

            <SidebarMenuItem>
              <SidebarMenuButton>
                <CircleUserIcon />
                <span>{user.first_name + " " + user.last_name}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>

        <SidebarRail />
      </Sidebar>

      <Dialog open={statsOpen} onOpenChange={setStatsOpen}>
        <DialogContent
          className="flex items-center justify-center w-1/2 h-3/5 sm:max-w-full bg-transparent p-0"
          showCloseButton={false}
        >
          <Stats stats={statsFull} />
        </DialogContent>
      </Dialog>
    </>
  );
}

function pagesGroup(navigate: NavigateFunction, activePage?: Page) {
  return (
    <SidebarGroup>
      <SidebarGroupLabel>Pages</SidebarGroupLabel>
      <SidebarMenu className="gap-2.5">
        {PageKeys.map((key) => {
          if (key === "create") return <></>;
          const pageName = capitalize(key);
          const page = Pages[key];
          const Icon = page.icon;

          return (
            <SidebarMenuItem key={key}>
              <SidebarMenuButton
                tooltip={pageName}
                isActive={key === activePage}
                onClick={() => navigate(page.path)}
              >
                <Icon />
                <span>{pageName}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}

// Hidden when the sidebar is collapsed.
function filtersGroup(
  filteredData: FilteredData,
  navigate: NavigateFunction,
  open: boolean,
  setOpen: (open: boolean) => void,
) {
  const validFilters = PageFilters[filteredData.activePage];
  const filters = filteredData.filters;

  // active filters
  const activeCount =
    (filters.year ? 1 : 0) +
    (filters.movie ? 1 : 0) +
    (filters.location ? 1 : 0) +
    (filters.format ? 1 : 0);

  if (!open && activeCount)
    return (
      <SidebarGroup>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton isActive onClick={() => setOpen(true)}>
              <FunnelIcon />
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
    );

  return (
    <SidebarGroup className="group-data-[collapsible=icon]:hidden">
      <SidebarGroupLabel className="flex gap-2.5">
        Filters
        {activeCount > 0 && (
          <span className="bg-foreground rounded-full aspect-square h-5 w-auto text-[1.2em] font-bold font-heading text-background flex justify-center items-center">
            {activeCount}
          </span>
        )}
      </SidebarGroupLabel>
      <SidebarMenu>
        <SidebarMenuItem className="flex flex-col gap-2.5">
          {validFilters.includes("year") && (
            <YearFilter
              value={filters.year}
              years={filteredData.years}
              onValueChange={(y) => applyFiler({ year: y }, navigate)}
            />
          )}

          {validFilters.includes("movie") && (
            <ComboboxFilter
              type="Movie"
              value={filters.movie}
              list={filteredData.movies}
              onValueChange={(m) => applyFiler({ movie: m?.id }, navigate)}
            />
          )}

          {validFilters.includes("location") && (
            <ComboboxFilter
              type="Location"
              value={filters.location}
              list={filteredData.locations}
              onValueChange={(l) => applyFiler({ location: l?.id }, navigate)}
            />
          )}

          {validFilters.includes("format") && (
            <FormatFilter
              value={filters.format}
              formats={filteredData.formats}
              onValueChange={(f) => applyFiler({ format: f?.id }, navigate)}
            />
          )}
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
  );
}

// Navigates to the new path with new search params.
// Preserves any original params and overwrites only the supplied filters.
function applyFiler(filters: Partial<Filters>, navigate: NavigateFunction) {
  const params = new URLSearchParams(location.search);

  const setOrDelete = (key: Filter, n?: number) =>
    n ? params.set(key, n.toString()) : params.delete(key);

  if ("year" in filters) setOrDelete("year", filters.year);
  if ("movie" in filters) setOrDelete("movie", filters.movie);
  if ("location" in filters) setOrDelete("location", filters.location);
  if ("format" in filters) setOrDelete("format", filters.format);

  navigate({ search: params.toString() }, { replace: true }); // do not add history record
}
