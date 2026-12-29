import { SidebarProvider } from "@/components/ui/sidebar";
import { Outlet, useLoaderData } from "react-router";
import type { LoaderData, OutletData } from "./types";
import FiltersSidebar from "./components/FiltersSidebar";
import Backdrop from "./components/Backdrop";

export default function SidebarLayout() {
  const data: LoaderData = useLoaderData();

  console.log(data.filteredData.years);

  // remount the sidebar to collapse it when visiting other pages
  return (
    <SidebarProvider className="size-full max-w-full max-h-full flex relative">
      <FiltersSidebar {...data} />
      <Outlet context={{ ...data.filteredData } satisfies OutletData} />
      <Backdrop />
    </SidebarProvider>
  );
}
