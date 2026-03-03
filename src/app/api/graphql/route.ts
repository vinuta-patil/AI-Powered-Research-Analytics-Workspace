// GraphQL endpoint via graphql-yoga
// Used exclusively for: company watchlist + nested historical comparisons
// Schema: Watchlist → Companies → HistoricalMetrics[]
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ message: "GraphQL endpoint — wired in Phase 4" });
}

export async function POST() {
  return NextResponse.json({ message: "GraphQL endpoint — wired in Phase 4" });
}
