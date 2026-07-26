import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
const payloadSchema = z.object({ pageId: z.string().min(1), translationId: z.string().min(1), pathname: z.string().startsWith("/") });
export async function POST(request: Request) {
  const authorization = request.headers.get("authorization");
  const secret = process.env.CONTENT_REVALIDATION_SECRET;
  if (!secret || authorization !== `Bearer ${secret}`) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const payload = payloadSchema.safeParse(await request.json().catch(() => null));
  if (!payload.success) return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  revalidateTag(`remote-page:${payload.data.pageId}`, "max");
  revalidateTag(`remote-page:${payload.data.translationId}`, "max");
  revalidatePath(payload.data.pathname);
  return NextResponse.json({ revalidated: true });
}
