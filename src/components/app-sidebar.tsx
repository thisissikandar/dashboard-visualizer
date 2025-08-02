"use client";

import { Filter, BarChart3 } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { FilterPanel } from "@/components/filter-panel";
import type { FilterParams, ApiFilters } from "@/types";

interface AppSidebarProps {
  availableFilters: ApiFilters;
  filters: FilterParams;
  setFilters: (filters: FilterParams) => void;
  onApplyFilters: (filters: FilterParams) => void;
}

export function AppSidebar({
  availableFilters,
  filters,
  setFilters,
  onApplyFilters,
}: AppSidebarProps) {
  console.log("AppSidebar rendered with filters:", filters);
  console.log("Available filters:", availableFilters);
  return (
    <Sidebar variant="inset">
      <SidebarHeader>
        <div className="flex items-center gap-2 px-2 py-2">
          <BarChart3 className="h-6 w-6" />
          <span className="font-semibold">Analytics Dashboard</span>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>
            <Filter className="h-4 w-4" />
            Filters
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <FilterPanel
              availableFilters={availableFilters ?? []}
              filters={filters ?? []}
              setFilters={setFilters}
              onApplyFilters={onApplyFilters}
            />
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
