"use client";

import { useCallback, useMemo, useState } from "react";
import { Database, Filter, Users } from "lucide-react";
import { GridToolbar } from "@/components/data-grid/grid-toolbar";
import { VirtualizedGrid } from "@/components/data-grid/virtualized-grid";
import { MetricCard } from "@/components/dashboard/metric-card";
import { SectionHeader } from "@/components/dashboard/section-header";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { getMockGridData, type SortDir, type SortKey } from "@/lib/mock-grid-data";

const GRID_HEIGHT = 520;
const DEFAULT_PAGE_SIZE = 100;

function filterRows(
  rows: ReturnType<typeof getMockGridData>,
  search: string,
  role: string,
  region: string,
  status: string
) {
  const q = search.trim().toLowerCase();
  return rows.filter((row) => {
    if (role !== "All" && row.role !== role) return false;
    if (region !== "All" && row.region !== region) return false;
    if (status !== "All" && row.status !== status) return false;
    if (!q) return true;
    const s = [String(row.id), row.name, row.email, row.role, row.region, row.status, row.createdAt]
      .join(" ")
      .toLowerCase();
    return s.includes(q);
  });
}

function sortRows<T>(rows: T[], key: SortKey, dir: SortDir, getVal: (r: T) => string | number) {
  const out = [...rows];
  out.sort((a, b) => {
    const va = getVal(a);
    const vb = getVal(b);
    const mul = dir === "asc" ? 1 : -1;
    if (typeof va === "number" && typeof vb === "number") return mul * (va - vb);
    return mul * String(va).localeCompare(String(vb));
  });
  return out;
}

export default function DataGridPage() {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [regionFilter, setRegionFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortKey, setSortKey] = useState<SortKey | null>(null);
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

  const debouncedSearch = useDebouncedValue(search, 300);
  const rawData = useMemo(() => getMockGridData(), []);

  const filtered = useMemo(
    () => filterRows(rawData, debouncedSearch, roleFilter, regionFilter, statusFilter),
    [rawData, debouncedSearch, roleFilter, regionFilter, statusFilter]
  );

  const sorted = useMemo(() => {
    if (!sortKey) return filtered;
    return sortRows(filtered, sortKey, sortDir, (r) => r[sortKey]);
  }, [filtered, sortKey, sortDir]);

  const totalFiltered = sorted.length;
  const totalPages = Math.max(1, Math.ceil(totalFiltered / pageSize));
  const clampedPage = Math.min(page, totalPages);
  const pageStart = (clampedPage - 1) * pageSize;
  const pageRows = useMemo(() => sorted.slice(pageStart, pageStart + pageSize), [sorted, pageStart, pageSize]);

  const handleSort = useCallback(
    (key: SortKey) => {
      if (sortKey === key) {
        setSortDir((d) => (d === "asc" ? "desc" : "asc"));
      } else {
        setSortKey(key);
        setSortDir("asc");
      }
      setPage(1);
    },
    [sortKey]
  );

  const handlePageChange = useCallback((p: number) => setPage(Math.max(1, Math.min(totalPages, p))), [totalPages]);

  const handlePageSizeChange = useCallback((size: number) => {
    setPageSize(size);
    setPage(1);
  }, []);

  const handleSearchChange = useCallback((v: string) => {
    setSearch(v);
    setPage(1);
  }, []);

  const handleRoleFilter = useCallback((v: string) => {
    setRoleFilter(v);
    setPage(1);
  }, []);

  const handleRegionFilter = useCallback((v: string) => {
    setRegionFilter(v);
    setPage(1);
  }, []);

  const handleStatusFilter = useCallback((v: string) => {
    setStatusFilter(v);
    setPage(1);
  }, []);

  return (
    <div className="space-y-5">
      <SectionHeader title="Operations Data Grid" description="Analyze thousands of records with filter, sort, pagination, and virtualization." />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <MetricCard label="Total Records" value={rawData.length.toLocaleString()} delta="Synthetic operational dataset" trend="neutral" icon={<Database className="size-4 text-muted-foreground" />} />
        <MetricCard label="Filtered Records" value={totalFiltered.toLocaleString()} delta={search ? "Search and filters applied" : "Showing all records"} trend="neutral" icon={<Filter className="size-4 text-muted-foreground" />} />
        <MetricCard label="Visible Rows" value={pageRows.length.toString()} delta={`Page ${clampedPage} of ${totalPages}`} trend="neutral" icon={<Users className="size-4 text-muted-foreground" />} />
      </div>

      <GridToolbar
        search={search}
        onSearchChange={handleSearchChange}
        roleFilter={roleFilter}
        onRoleFilterChange={handleRoleFilter}
        regionFilter={regionFilter}
        onRegionFilterChange={handleRegionFilter}
        statusFilter={statusFilter}
        onStatusFilterChange={handleStatusFilter}
        page={clampedPage}
        pageSize={pageSize}
        onPageSizeChange={handlePageSizeChange}
        totalFiltered={totalFiltered}
        onPageChange={handlePageChange}
      />

      <VirtualizedGrid rows={pageRows} sortKey={sortKey} sortDir={sortDir} onSort={handleSort} containerHeight={GRID_HEIGHT} />
    </div>
  );
}
