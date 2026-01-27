/**
 * Mock data for Data Grid. 7,500 rows (within 5k–10k), stable ids.
 * Generated once at module load; filter/sort operate on this.
 */

export type GridRow = {
  id: number;
  name: string;
  email: string;
  role: string;
  region: string;
  status: string;
  createdAt: string;
};

const ROLES = ["Admin", "Editor", "Viewer", "Support", "Manager", "Analyst"] as const;
const REGIONS = ["North America", "Europe", "Asia", "Latin America", "Oceania"] as const;
const STATUSES = ["Active", "Inactive", "Pending"] as const;
const FIRST = ["James", "Mary", "John", "Patricia", "Robert", "Jennifer", "Michael", "Linda", "William", "Elizabeth", "David", "Barbara", "Richard", "Susan", "Joseph", "Jessica"];
const LAST = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Wilson", "Anderson", "Thomas", "Taylor"];

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function pick<T>(arr: readonly T[], seed: number): T {
  return arr[Math.floor(seededRandom(seed) * arr.length)]!;
}

function generateRow(i: number): GridRow {
  const id = i + 1;
  const name = `${pick(FIRST, id * 3)} ${pick(LAST, id * 7)}`;
  const email = `user${id}@example.com`;
  const role = pick(ROLES, id * 11);
  const region = pick(REGIONS, id * 13);
  const status = pick(STATUSES, id * 17);
  const year = 2022 + Math.floor(seededRandom(id * 19) * 3);
  const month = String(1 + Math.floor(seededRandom(id * 23) * 12)).padStart(2, "0");
  const day = String(1 + Math.floor(seededRandom(id * 29) * 28)).padStart(2, "0");
  const createdAt = `${year}-${month}-${day}`;
  return { id, name, email, role, region, status, createdAt };
}

const ROW_COUNT = 7500;
let cached: GridRow[] | null = null;

function buildFallback(): GridRow[] {
  return Array.from({ length: 100 }, (_, i) => ({
    id: i + 1,
    name: `User ${i + 1}`,
    email: `user${i + 1}@example.com`,
    role: "Viewer",
    region: "North America",
    status: "Active",
    createdAt: "2024-01-01",
  }));
}

export function getMockGridData(): GridRow[] {
  if (cached) return cached;
  try {
    cached = Array.from({ length: ROW_COUNT }, (_, i) => generateRow(i));
    return cached;
  } catch {
    return buildFallback();
  }
}

export type SortKey = keyof GridRow;
export type SortDir = "asc" | "desc";
