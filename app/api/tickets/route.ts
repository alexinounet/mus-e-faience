import { NextResponse } from "next/server";

import { TicketOrderSchema } from "@/lib/schemas";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = TicketOrderSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { errors: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  const reference = `MIF-${Date.now().toString().slice(-8)}`;

  return NextResponse.json({
    success: true,
    reference,
    message:
      "Votre réservation est confirmée. Présentez cette référence à l'accueil ou retrouvez-la dans l'e-mail de confirmation simulé.",
  });
}
