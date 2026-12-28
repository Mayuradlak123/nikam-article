import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      error:
        "Public user registration is disabled. All articles are open to read without an account.",
    },
    { status: 403 }
  );
}
