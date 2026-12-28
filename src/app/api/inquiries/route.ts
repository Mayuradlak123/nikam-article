import { NextResponse } from "next/server";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";
import { inquirySchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = inquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid form input" },
        { status: 400 }
      );
    }

    if (!isDatabaseConfigured()) {
      return NextResponse.json(
        {
          ok: true,
          preview: true,
          message: "Inquiry received in preview mode. Connect Neon DB to store messages.",
        },
        { status: 201 }
      );
    }

    const inquiry = await prisma.contactInquiry.create({
      data: parsed.data,
      select: { id: true, createdAt: true },
    });

    return NextResponse.json(
      {
        ok: true,
        inquiry,
        message: "Thank you. Our editorial & advisory desk will respond shortly.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Inquiry submit error:", err);
    return NextResponse.json({ error: "Unable to submit inquiry." }, { status: 500 });
  }
}
