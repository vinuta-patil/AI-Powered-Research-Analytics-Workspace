// REST: Document upload + processing queue
// POST /api/documents       → upload file, enqueue for processing
// GET  /api/documents       → list all documents with status
// GET  /api/documents/[id]  → single document with extracted KPIs
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ message: "documents route — wired in Phase 4" });
}

export async function POST() {
  return NextResponse.json({ message: "documents route — wired in Phase 4" });
}
