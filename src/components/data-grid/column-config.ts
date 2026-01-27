import type { GridRow, SortKey } from "@/lib/mock-grid-data";

export const COLUMNS: { key: SortKey; label: string; width: number }[] = [
  { key: "id", label: "ID", width: 70 },
  { key: "name", label: "Name", width: 140 },
  { key: "email", label: "Email", width: 180 },
  { key: "role", label: "Role", width: 100 },
  { key: "region", label: "Region", width: 120 },
  { key: "status", label: "Status", width: 90 },
  { key: "createdAt", label: "Created", width: 110 },
];

export const TOTAL_WIDTH = COLUMNS.reduce((s, c) => s + c.width, 0);

export function getCellValue(row: GridRow, key: SortKey): string | number {
  return row[key];
}
