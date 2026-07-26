import { NextResponse } from "next/server";
import { getPageById } from "@/features/remote-pages/application/get-page-by-id";
export async function GET(_request: Request, { params }: { params: Promise<{ pageId: string }> }) {
  const page = await getPageById((await params).pageId);
  return page ? NextResponse.json(page) : NextResponse.json({ error: "Page not found" }, { status: 404 });
}
