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
  type Filters,
  type LoaderData,
  type Page,
} from "../types";
import YearFilter from "./YearFilter";
import FormatFilter from "./FormatFilter";
import Stats from "@/features/stats/Stats";
import { useNavigate, type NavigateFunction } from "react-router";
import ComboboxFilter from "./ComboboxFilter";

export default function FiltersSidebar({
  filters,
  user,
  userData,
  stats,
  activePage,
}: Omit<LoaderData, "defaultOpen">) {
  const { open, setOpen, toggleSidebar } = useSidebar();
  const [statsOpen, setStatsOpen] = useState(false);
  const navigate = useNavigate();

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
          {activePage &&
            filtersGroup(
              filters,
              userData,
              activePage,
              navigate,
              open,
              setOpen,
            )}
        </SidebarContent>

        <SidebarFooter>
          <SidebarMenu>
            {activePage === "Bookings" && (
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
                    tooltip={`Stats for ${filters && "year" in filters && filters.year ? filters.year : "all years"}`}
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
          <Stats stats={stats} />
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
          const page = Pages[key];
          const Icon = page.icon;

          return (
            <SidebarMenuItem key={key}>
              <SidebarMenuButton
                tooltip={key}
                isActive={key === activePage}
                onClick={() => navigate(Pages[key].path)}
              >
                <Icon />
                <span>{key}</span>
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
  filters: Filters,
  userData: LoaderData["userData"],
  activePage: Page,
  navigate: NavigateFunction,
  open: boolean,
  setOpen: (open: boolean) => void,
) {
  const validFilters = PageFilters[activePage];
  const movies = userData[0];
  const locations = userData[1];
  const formats = userData[2];

  const year = validFilters.includes("year") ? filters.year : undefined;
  const movie = validFilters.includes("movieId")
    ? movies.find((m) => m.id === filters.movieId)
    : undefined;
  const location = validFilters.includes("locationId")
    ? locations.find((l) => l.id === filters.locationId)
    : undefined;
  const format = validFilters.includes("formatId")
    ? formats.find((f) => f.id === filters.formatId)
    : undefined;

  // active filters
  const activeCount =
    (year ? 1 : 0) + (movie ? 1 : 0) + (location ? 1 : 0) + (format ? 1 : 0);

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
              value={year}
              onValueChange={(y) => applyFiler({ year: y }, navigate)}
            />
          )}

          {validFilters.includes("movieId") && (
            <ComboboxFilter
              type="Movie"
              value={movie}
              list={movies}
              onValueChange={(m) => applyFiler({ movieId: m?.id }, navigate)}
            />
          )}

          {validFilters.includes("locationId") && (
            <ComboboxFilter
              type="Location"
              value={location}
              list={locations}
              onValueChange={(l) => applyFiler({ locationId: l?.id }, navigate)}
            />
          )}

          {validFilters.includes("formatId") && (
            <FormatFilter
              value={format}
              formats={formats}
              onValueChange={(f) => applyFiler({ formatId: f?.id }, navigate)}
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
  if ("movieId" in filters) setOrDelete("movieId", filters.movieId);
  if ("locationId" in filters) setOrDelete("locationId", filters.locationId);
  if ("formatId" in filters) setOrDelete("formatId", filters.formatId);

  navigate({ search: params.toString() }, { replace: true }); // do not add history record
}
