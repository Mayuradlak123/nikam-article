import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  if (!isDatabaseConfigured()) return NextResponse.json({ error: "Database not configured" }, { status: 503 });

  const { id } = await context.params;
  const body = await request.json();
  if (body?.role !== "ADMIN" && body?.role !== "USER") {
    return NextResponse.json({ error: "Invalid role" }, { status: 400 });
  }

  if (id === admin.userId && body.role !== "ADMIN") {
    return NextResponse.json(
      { error: "You cannot remove your own admin privileges." },
      { status: 400 }
    );
  }

  const user = await prisma.user.update({
    where: { id },
    data: { role: body.role },
    select: { id: true, name: true, email: true, role: true },
  });
  return NextResponse.json({ user });
}
