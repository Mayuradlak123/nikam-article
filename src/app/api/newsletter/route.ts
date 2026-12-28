import { NextResponse } from "next/server";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";
import { newsletterSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = newsletterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid email address" },
        { status: 400 }
      );
    }

    if (!isDatabaseConfigured()) {
      return NextResponse.json(
        {
          ok: true,
          preview: true,
          message: "Thank you for subscribing! Connect Neon DB to persist subscribers.",
        },
        { status: 201 }
      );
    }

    await prisma.newsletterSubscriber.upsert({
      where: { email: parsed.data.email },
      update: { active: true, name: parsed.data.name || undefined },
      create: {
        email: parsed.data.email,
        name: parsed.data.name || null,
        active: true,
      },
    });

    return NextResponse.json(
      { ok: true, message: "Subscribed to the weekly CA briefing." },
      { status: 201 }
    );
  } catch (err) {
    console.error("Newsletter subscribe error:", err);
    return NextResponse.json({ error: "Unable to subscribe right now." }, { status: 500 });
  }
}
