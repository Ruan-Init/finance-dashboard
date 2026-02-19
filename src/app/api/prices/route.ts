import { NextResponse } from "next/server";
import { assets as initialAssets, Asset } from "@/lib/data";

// Keep a mutable copy of the assets so that each request can simulate
// small incremental updates. In production this would either call a real
// financial data API or a websocket stream. Here we just randomize the
// prices for demo purposes.
let currentAssets: Asset[] = initialAssets.map((a) => ({ ...a }));

// helper to apply a small random change to a price
function randomizeAsset(a: Asset): Asset {
  // generate a percent change between -2% and +2%
  const changePercent = Math.random() * 4 - 2;
  const newValue = a.value * (1 + changePercent / 100);

  return {
    ...a,
    value: parseFloat(newValue.toFixed(2)),
    change24h: parseFloat(changePercent.toFixed(2)),
  };
}

export async function GET() {
  // update each asset and return the new list
  currentAssets = currentAssets.map(randomizeAsset);
  return NextResponse.json({ assets: currentAssets });
}
