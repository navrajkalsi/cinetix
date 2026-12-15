import { SidebarProvider } from "@/components/ui/sidebar";
import { Outlet, useLoaderData } from "react-router";
import type { LoaderData, OutletData } from "./types";
import FiltersSidebar from "./components/FiltersSidebar";
import Backdrop from "./components/Backdrop";

export default function SidebarLayout() {
  const data: LoaderData = useLoaderData();

  // remount the sidebar to collapse it when visiting other pages
  return (
    <div className="size-full max-w-full max-h-full flex">
      <SidebarProvider defaultOpen={data.activePage === "Bookings"}>
        <FiltersSidebar {...data} />
        <Outlet context={{ ...data } satisfies OutletData} />
        <Backdrop />
      </SidebarProvider>
    </div>
  );
}
