import { del, list } from "@vercel/blob";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Admin access required." }, { status: 403 });
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json({
      configured: false,
      blobs: [],
      message: "Connect Vercel Blob Storage (BLOB_READ_WRITE_TOKEN) to browse uploaded media.",
    });
  }

  try {
    const result = await list({ prefix: "nikam-articles/", limit: 100 });
    return NextResponse.json({
      configured: true,
      blobs: result.blobs.map((b) => ({
        url: b.url,
        pathname: b.pathname,
        size: b.size,
        uploadedAt: b.uploadedAt.toISOString(),
      })),
    });
  } catch (err) {
    console.error("Vercel Blob list error:", err);
    return NextResponse.json(
      { configured: true, blobs: [], error: "Unable to list Vercel Blob media." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Admin access required." }, { status: 403 });
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json({ error: "Vercel Blob is not configured." }, { status: 503 });
  }

  try {
    const body = await request.json();
    const url = typeof body?.url === "string" ? body.url : "";
    if (!url || !url.includes(".blob.vercel-storage.com")) {
      return NextResponse.json({ error: "Valid Vercel Blob URL required." }, { status: 400 });
    }

    await del(url);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Vercel Blob delete error:", err);
    return NextResponse.json({ error: "Unable to delete media file." }, { status: 500 });
  }
}
