"use client";

import { memo, useRef, useState, useEffect } from "react";
import type { GridRow } from "@/lib/mock-grid-data";
import type { SortKey, SortDir } from "@/lib/mock-grid-data";
import { COLUMNS, TOTAL_WIDTH, getCellValue } from "./column-config";
import { cn } from "@/lib/utils";
import { ArrowDown, ArrowUp } from "lucide-react";

const ROW_HEIGHT = 40;
const HEADER_HEIGHT = 40;
const OVERSCAN = 5;

export interface VirtualizedGridProps {
  rows: GridRow[];
  sortKey: SortKey | null;
  sortDir: SortDir;
  onSort: (key: SortKey) => void;
  containerHeight: number;
}

function GridHeader({
  sortKey,
  sortDir,
  onSort,
}: {
  sortKey: SortKey | null;
  sortDir: SortDir;
  onSort: (key: SortKey) => void;
}) {
  return (
    <div
      className="sticky top-0 z-10 flex shrink-0 border-b bg-muted/80 text-left text-sm font-medium backdrop-blur"
      style={{ height: HEADER_HEIGHT }}
      role="row"
    >
      {COLUMNS.map(({ key, label, width }) => (
        <button
          key={key}
          type="button"
          className={cn(
            "flex cursor-pointer items-center gap-1 rounded px-2 py-1.5 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
            key === "id" && "justify-end"
          )}
          style={{ width, minWidth: width }}
          onClick={() => onSort(key)}
        >
          {label}
          {sortKey === key &&
            (sortDir === "asc" ? <ArrowUp className="size-3" /> : <ArrowDown className="size-3" />)}
        </button>
      ))}
    </div>
  );
}

const GridRow = memo(function GridRowComponent({
  row,
  style,
}: {
  row: GridRow;
  style: React.CSSProperties;
}) {
  return (
    <div
      className="flex border-b border-border/40 bg-background text-sm transition-colors duration-150 hover:bg-muted/50"
      style={style}
      role="row"
    >
      {COLUMNS.map(({ key, width }) => (
        <div
          key={key}
          className={cn("truncate px-2 py-2", key === "id" && "text-right")}
          style={{ width, minWidth: width }}
          role="cell"
        >
          {String(getCellValue(row, key))}
        </div>
      ))}
    </div>
  );
});

export const VirtualizedGrid = memo(function VirtualizedGrid({
  rows,
  sortKey,
  sortDir,
  onSort,
  containerHeight,
}: VirtualizedGridProps) {
  const listHeight = Math.max(0, containerHeight - HEADER_HEIGHT);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollTop, setScrollTop] = useState(0);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onScroll = () => setScrollTop(el.scrollTop);
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const totalHeight = rows.length * ROW_HEIGHT;
  const startIndex = Math.max(
    0,
    Math.floor(scrollTop / ROW_HEIGHT) - OVERSCAN
  );
  const visibleCount = Math.ceil(listHeight / ROW_HEIGHT) + OVERSCAN * 2;
  const endIndex = Math.min(rows.length - 1, startIndex + visibleCount - 1);
  const visibleRows = rows.slice(startIndex, endIndex + 1);

  if (rows.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border/60 bg-muted/20 py-16"
        style={{ height: containerHeight, minWidth: TOTAL_WIDTH }}
      >
        <p className="text-sm font-medium text-foreground">No rows match your filters.</p>
        <p className="text-xs text-muted-foreground">Try adjusting search or filters.</p>
      </div>
    );
  }

  return (
    <div
      className="overflow-x-auto overflow-y-hidden rounded-xl border border-border/60 bg-card"
      style={{ height: containerHeight }}
    >
      <div style={{ minWidth: TOTAL_WIDTH }}>
        <GridHeader sortKey={sortKey} sortDir={sortDir} onSort={onSort} />
        <div
          ref={scrollRef}
          className="overflow-y-auto overflow-x-hidden"
          style={{ height: listHeight, width: "100%" }}
          role="grid"
          aria-rowcount={rows.length}
        >
          <div style={{ height: totalHeight, position: "relative", minWidth: TOTAL_WIDTH }}>
            {visibleRows.map((row, i) => {
              const index = startIndex + i;
              return (
                <GridRow
                  key={row.id}
                  row={row}
                  style={{
                    position: "absolute",
                    left: 0,
                    top: index * ROW_HEIGHT,
                    width: TOTAL_WIDTH,
                    height: ROW_HEIGHT,
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
});
