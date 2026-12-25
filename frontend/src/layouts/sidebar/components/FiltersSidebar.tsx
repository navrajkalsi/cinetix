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
  BadgeCheckIcon,
  ChartSplineIcon,
  FunnelIcon,
  LogOutIcon,
  PlusIcon,
  SidebarIcon,
} from "lucide-react";
import { Fragment, useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import {
  PageFilters,
  PageKeys,
  Pages,
  type Filter,
  type Filters,
  type FiltersFull,
  type LoaderData,
  type OutletData,
  type Page,
} from "../types";
import YearFilter from "./YearFilter";
import FormatFilter from "./FormatFilter";
import Stats from "@/features/stats/Stats";
import { useNavigate, type NavigateFunction } from "react-router";
import ComboboxFilter from "./ComboboxFilter";
import { capitalize } from "@/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { User } from "@/features/auth/types";
import { Button } from "@/components/ui/button";

export default function FiltersSidebar({
  user,
  statsFull,
  filteredData,
}: LoaderData) {
  const { open, setOpen, toggleSidebar, isMobile } = useSidebar();
  const [statsOpen, setStatsOpen] = useState(false);
  const navigate = useNavigate();
  const activePage = filteredData.activePage;
  const filters = filteredData.filters;

  return (
    <>
      <Sidebar variant="sidebar" collapsible="icon">
        <SidebarHeader className="my-2">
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
          {PageFilters[activePage].length > 0 && (
            <>
              <SidebarSeparator className="bg-muted-foreground h-0.5 rounded-full" />
              {filtersGroup(filteredData, navigate, open, setOpen)}
            </>
          )}
        </SidebarContent>

        <SidebarFooter>
          {footer(navigate, activePage, filters, user, isMobile, setStatsOpen)}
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

function pagesGroup(navigate: NavigateFunction, activePage: Page) {
  return (
    <SidebarGroup>
      <SidebarGroupLabel>Pages</SidebarGroupLabel>
      <SidebarMenu className="gap-2.5">
        {PageKeys.map((key) => {
          if (key === "create") return <Fragment key={key} />;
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
  filteredData: OutletData,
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

function footer(
  navigate: NavigateFunction,
  activePage: Page,
  filters: FiltersFull,
  user: User,
  isMobile: boolean,
  setStatsOpen: (open: boolean) => void,
) {
  return (
    <SidebarMenu className="gap-2">
      {activePage === "bookings" && (
        <SidebarMenuItem>
          <SidebarMenuButton
            tooltip={`Stats for ${filters.year ?? "all years"}`}
            onClick={() => setStatsOpen(true)}
          >
            <ChartSplineIcon />
            <span>Stats</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      )}

      <SidebarMenuItem>
        <SidebarMenuButton
          tooltip="Create new booking"
          isActive={activePage === "create"}
          onClick={() => navigate("/create")}
        >
          <PlusIcon />
          <span>Add Booking</span>
        </SidebarMenuButton>
      </SidebarMenuItem>

      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            nativeButton
            className="p-2"
            render={<SidebarMenuButton size="lg" tooltip="Account" />}
          >
            {userAvatar(user)}
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="min-w-56"
            side={isMobile ? "bottom" : "right"}
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel className="font-normal">
                <div className="flex items-center gap-2 p-1 text-start text-sm">
                  {userAvatar(user)}
                </div>
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup className="flex flex-col gap-0.5">
              <DropdownMenuItem
                className="cursor-pointer w-full justify-baseline"
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => navigate("/account")}
                  />
                }
              >
                <BadgeCheckIcon aria-hidden="true" />
                Account
              </DropdownMenuItem>
              <DropdownMenuItem
                className="cursor-pointer w-full justify-baseline"
                render={
                  <Button
                    type="button"
                    variant="destructive"
                    onClick={() => navigate("/logout")}
                  />
                }
              >
                <LogOutIcon aria-hidden="true" />
                Log out
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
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

function userAvatar(user: User) {
  const username = user.first_name + " " + user.last_name;
  return (
    <>
      <Avatar>
        <AvatarImage alt={username} src={user.profile_picture ?? ""} />
        <AvatarFallback className="bg-muted-foreground text-background">
          {initiales(user)}
        </AvatarFallback>
      </Avatar>
      <div className="grid flex-1 text-start text-sm leading-tight">
        <span className="truncate font-medium">{username}</span>
        {user.email && <span className="truncate text-xs">{user.email}</span>}
      </div>
    </>
  );
}

function initiales(user: User) {
  return user.first_name.charAt(0) + user.last_name.charAt(0);
}
