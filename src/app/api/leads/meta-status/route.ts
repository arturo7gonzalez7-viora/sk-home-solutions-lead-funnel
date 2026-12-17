import { NextRequest, NextResponse } from "next/server";
import { ensureSchema, getSql } from "@/lib/db";

// GET /api/leads/meta-status?id=<lead uuid>
// What this lead sent to Meta: event name, the event_id the browser and the
// Conversions API share, and Meta's reply to the server send. No personal
// data; the lead id is a random UUID only the submitter's browser receives.
export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id") ?? "";
  if (!/^[0-9a-f-]{36}$/i.test(id)) return NextResponse.json({ error: "bad_id" }, { status: 400 });
  await ensureSchema();
  const [row] = await getSql()`
    select meta_event_name, meta_event_id, meta_capi_status from leads where id = ${id}
  `;
  if (!row) return NextResponse.json({ error: "not_found" }, { status: 404 });
  return NextResponse.json(row, { headers: { "Cache-Control": "no-store" } });
}
