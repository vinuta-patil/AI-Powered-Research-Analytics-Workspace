// Streaming agent runs via Vercel AI SDK
// POST /api/agents → start a research run, streams tool call events back
import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({ message: "agents route — wired in Phase 4" });
}
