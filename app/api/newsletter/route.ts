import { NextResponse } from "next/server";

import { NewsletterFormSchema } from "@/lib/schemas";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = NewsletterFormSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { errors: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  return NextResponse.json({
    success: true,
    message: "Inscription enregistrée.",
  });
}
