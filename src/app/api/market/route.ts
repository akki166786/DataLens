import { NextResponse } from "next/server";

const TICKERS: Record<string, string> = {
  AAPL: "aapl.us",
  MSFT: "msft.us",
  TSLA: "tsla.us",
};

function fallbackRows() {
  const base = 180;
  return Array.from({ length: 90 }, (_, i) => {
    const trend = i * 0.35;
    const noise = (Math.sin(i / 5) + Math.cos(i / 4)) * 2;
    const close = base + trend + noise;
    return {
      date: new Date(Date.now() - (89 - i) * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
      open: Number((close - 1.1).toFixed(2)),
      high: Number((close + 1.8).toFixed(2)),
      low: Number((close - 2.0).toFixed(2)),
      close: Number(close.toFixed(2)),
      volume: 1200000 + i * 6700,
    };
  });
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const ticker = (searchParams.get("ticker") ?? "AAPL").toUpperCase();
  const sourceTicker = TICKERS[ticker] ?? TICKERS.AAPL;

  try {
    const response = await fetch(`https://stooq.com/q/d/l/?s=${sourceTicker}&i=d`, {
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      return NextResponse.json({ ticker, rows: fallbackRows(), source: "fallback" });
    }

    const csv = await response.text();
    const lines = csv.trim().split("\n");
    const rows = lines.slice(1).map((line) => {
      const [date, open, high, low, close, volume] = line.split(",");
      return {
        date,
        open: Number(open),
        high: Number(high),
        low: Number(low),
        close: Number(close),
        volume: Number(volume),
      };
    });

    const filtered = rows.filter((r) => Number.isFinite(r.open) && Number.isFinite(r.close)).slice(-90);
    return NextResponse.json({ ticker, rows: filtered, source: "stooq" });
  } catch {
    return NextResponse.json({ ticker, rows: fallbackRows(), source: "fallback" });
  }
}
