import { NextResponse } from "next/server";

import { ContactFormSchema } from "@/lib/schemas";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = ContactFormSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { errors: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  return NextResponse.json({
    success: true,
    message: "Votre message a bien été enregistré par le musée.",
  });
}
