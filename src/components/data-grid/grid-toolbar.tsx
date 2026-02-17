"use client";

import { memo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const PAGE_SIZES = [50, 100, 200] as const;
const ROLES = ["All", "Admin", "Editor", "Viewer", "Support", "Manager", "Analyst"];
const REGIONS = ["All", "North America", "Europe", "Asia", "Latin America", "Oceania"];
const STATUSES = ["All", "Active", "Inactive", "Pending"];

export interface GridToolbarProps {
  search: string;
  onSearchChange: (v: string) => void;
  roleFilter: string;
  onRoleFilterChange: (v: string) => void;
  regionFilter: string;
  onRegionFilterChange: (v: string) => void;
  statusFilter: string;
  onStatusFilterChange: (v: string) => void;
  page: number;
  pageSize: number;
  onPageSizeChange: (v: number) => void;
  totalFiltered: number;
  onPageChange: (page: number) => void;
}

export const GridToolbar = memo(function GridToolbar({
  search,
  onSearchChange,
  roleFilter,
  onRoleFilterChange,
  regionFilter,
  onRegionFilterChange,
  statusFilter,
  onStatusFilterChange,
  page,
  pageSize,
  onPageSizeChange,
  totalFiltered,
  onPageChange,
}: GridToolbarProps) {
  const totalPages = Math.max(1, Math.ceil(totalFiltered / pageSize));
  const start = totalFiltered === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalFiltered);

  return (
    <div className="rounded-xl border border-border/60 bg-card p-4">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <div className="w-full min-w-[200px] sm:w-72">
            <Label htmlFor="grid-search" className="sr-only">
              Search
            </Label>
            <Input id="grid-search" placeholder="Search by id, name, email, role..." value={search} onChange={(e) => onSearchChange(e.target.value)} />
          </div>
          <Select value={roleFilter} onValueChange={onRoleFilterChange}>
            <SelectTrigger className="w-[130px]">
              <SelectValue placeholder="Role" />
            </SelectTrigger>
            <SelectContent>
              {ROLES.map((r) => (
                <SelectItem key={r} value={r}>
                  {r}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={regionFilter} onValueChange={onRegionFilterChange}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Region" />
            </SelectTrigger>
            <SelectContent>
              {REGIONS.map((r) => (
                <SelectItem key={r} value={r}>
                  {r}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={onStatusFilterChange}>
            <SelectTrigger className="w-[120px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              {STATUSES.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Label htmlFor="page-size" className="whitespace-nowrap text-sm text-muted-foreground">
              Rows
            </Label>
            <Select value={String(pageSize)} onValueChange={(v) => onPageSizeChange(Number(v))}>
              <SelectTrigger id="page-size" className="w-[70px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {PAGE_SIZES.map((s) => (
                  <SelectItem key={s} value={String(s)}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <span className="whitespace-nowrap text-sm text-muted-foreground">
            {start}–{end} of {totalFiltered}
          </span>
          <div className="flex gap-1">
            <Button variant="outline" size="icon" className="h-8 w-8 transition-colors hover:bg-muted hover:border-muted-foreground/30" onClick={() => onPageChange(page - 1)} disabled={page <= 1} aria-label="Previous page">
              <ChevronLeft className="size-4" />
            </Button>
            <Button variant="outline" size="icon" className="h-8 w-8 transition-colors hover:bg-muted hover:border-muted-foreground/30" onClick={() => onPageChange(page + 1)} disabled={page >= totalPages} aria-label="Next page">
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
});
