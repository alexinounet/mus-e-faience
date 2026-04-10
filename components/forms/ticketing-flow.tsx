"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState, useTransition } from "react";
import { useForm, useWatch } from "react-hook-form";

import { ticketTypes } from "@/data/site";
import { TicketOrderSchema, type TicketOrderValues } from "@/lib/schemas";
import { euro } from "@/lib/utils";

const storageKey = "mif-ticket-order";

type TicketConfirmation = {
  reference: string;
  message: string;
};

export function TicketingFlow() {
  const [confirmation, setConfirmation] = useState<TicketConfirmation | null>(null);
  const [isPending, startTransition] = useTransition();
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TicketOrderValues>({
    resolver: zodResolver(TicketOrderSchema),
    defaultValues: {
      visitDate: "",
      ticketType: "plein",
      quantity: 2,
      fullName: "",
      email: "",
      phone: "",
      notes: "",
      consent: false,
    },
  });

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(storageKey);
      if (!stored) return;

      const parsed = TicketOrderSchema.safeParse(JSON.parse(stored));
      if (parsed.success) {
        reset(parsed.data);
      }
    } catch {
      window.localStorage.removeItem(storageKey);
    }
  }, [reset]);

  const values = useWatch({ control });

  useEffect(() => {
    const parsed = TicketOrderSchema.safeParse(values);
    if (parsed.success) {
      window.localStorage.setItem(storageKey, JSON.stringify(parsed.data));
    }
  }, [values]);

  const selectedType = ticketTypes.find((ticketType) => ticketType.id === values.ticketType);
  const total = selectedType && values.quantity ? selectedType.price * values.quantity : 0;

  async function onSubmit(formValues: TicketOrderValues) {
    const response = await fetch("/api/tickets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formValues),
    });

    if (!response.ok) {
      throw new Error("La réservation n'a pas pu être validée.");
    }

    const data = (await response.json()) as TicketConfirmation;
    window.localStorage.removeItem(storageKey);
    startTransition(() => setConfirmation(data));
    reset({
      visitDate: "",
      ticketType: "plein",
      quantity: 2,
      fullName: "",
      email: "",
      phone: "",
      notes: "",
      consent: false,
    });
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr,0.8fr]">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6 rounded-[1.75rem] border border-faience/10 bg-white p-6 shadow-card"
      >
        <div>
          <h2 className="font-display text-3xl text-ink">Choisir sa visite</h2>
          <p className="mt-2 text-sm leading-7 text-ink/70">
            Réservation simulée mais complète, avec validation du formulaire et confirmation de
            commande.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-ink">Date de visite</span>
            <input
              type="date"
              {...register("visitDate")}
              className="w-full rounded-2xl border border-faience/15 bg-ivory px-4 py-3 text-sm text-ink outline-none transition focus:border-faience"
            />
            {errors.visitDate ? (
              <span className="mt-2 block text-sm text-terracotta">
                {errors.visitDate.message}
              </span>
            ) : null}
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-ink">Type de billet</span>
            <select
              {...register("ticketType")}
              className="w-full rounded-2xl border border-faience/15 bg-ivory px-4 py-3 text-sm text-ink outline-none transition focus:border-faience"
            >
              {ticketTypes.map((ticketType) => (
                <option key={ticketType.id} value={ticketType.id}>
                  {ticketType.label}
                </option>
              ))}
            </select>
            {errors.ticketType ? (
              <span className="mt-2 block text-sm text-terracotta">
                {errors.ticketType.message}
              </span>
            ) : null}
          </label>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-ink">Quantité</span>
            <input
              type="number"
              min="1"
              max="10"
              {...register("quantity", { valueAsNumber: true })}
              className="w-full rounded-2xl border border-faience/15 bg-ivory px-4 py-3 text-sm text-ink outline-none transition focus:border-faience"
            />
            {errors.quantity ? (
              <span className="mt-2 block text-sm text-terracotta">{errors.quantity.message}</span>
            ) : null}
          </label>

          <div className="rounded-2xl border border-faience/10 bg-sand/50 p-4 text-sm text-ink/75">
            <p className="font-semibold text-ink">Ce billet inclut</p>
            <p className="mt-2">
              Accès au parcours permanent, à l&rsquo;exposition en cours et au hall des matières.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-ink">Nom de la réservation</span>
            <input
              type="text"
              {...register("fullName")}
              className="w-full rounded-2xl border border-faience/15 bg-ivory px-4 py-3 text-sm text-ink outline-none transition focus:border-faience"
            />
            {errors.fullName ? (
              <span className="mt-2 block text-sm text-terracotta">
                {errors.fullName.message}
              </span>
            ) : null}
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-ink">E-mail</span>
            <input
              type="email"
              {...register("email")}
              className="w-full rounded-2xl border border-faience/15 bg-ivory px-4 py-3 text-sm text-ink outline-none transition focus:border-faience"
            />
            {errors.email ? (
              <span className="mt-2 block text-sm text-terracotta">{errors.email.message}</span>
            ) : null}
          </label>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-ink">Téléphone</span>
            <input
              type="tel"
              {...register("phone")}
              className="w-full rounded-2xl border border-faience/15 bg-ivory px-4 py-3 text-sm text-ink outline-none transition focus:border-faience"
            />
            {errors.phone ? (
              <span className="mt-2 block text-sm text-terracotta">{errors.phone.message}</span>
            ) : null}
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-ink">Note complémentaire</span>
            <input
              type="text"
              {...register("notes")}
              className="w-full rounded-2xl border border-faience/15 bg-ivory px-4 py-3 text-sm text-ink outline-none transition focus:border-faience"
              placeholder="Besoin spécifique, visite accompagnée..."
            />
          </label>
        </div>

        <label className="flex items-start gap-3 rounded-2xl border border-faience/10 bg-ivory p-4 text-sm text-ink/75">
          <input type="checkbox" {...register("consent")} className="mt-1 accent-faience" />
          <span>
            J&rsquo;accepte les conditions de réservation et le traitement de mes données pour
            l&rsquo;émission d&rsquo;une confirmation.
          </span>
        </label>
        {errors.consent ? (
          <span className="block text-sm text-terracotta">{errors.consent.message}</span>
        ) : null}

        <button
          type="submit"
          disabled={isSubmitting || isPending}
          className="inline-flex rounded-full bg-terracotta px-5 py-3 text-sm font-semibold text-white transition hover:bg-terracotta/90"
        >
          {isSubmitting || isPending ? "Validation..." : "Valider la commande"}
        </button>
      </form>

      <aside className="space-y-6">
        <div className="rounded-[1.75rem] border border-faience/10 bg-white p-6 shadow-card">
          <p className="text-xs uppercase tracking-[0.28em] text-faience/80">Résumé</p>
          <div className="mt-4 space-y-3 text-sm text-ink/75">
            <div className="flex items-center justify-between gap-4">
              <span>Billet</span>
              <span className="font-semibold text-ink">{selectedType?.label ?? "À choisir"}</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span>Date</span>
              <span className="font-semibold text-ink">{values.visitDate || "Non définie"}</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span>Quantité</span>
              <span className="font-semibold text-ink">{values.quantity || 0}</span>
            </div>
            <div className="border-t border-faience/10 pt-3">
              <div className="flex items-center justify-between gap-4">
                <span>Total estimé</span>
                <span className="font-display text-3xl text-ink">{euro(total)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-[1.75rem] border border-faience/10 bg-sand/50 p-6">
          <p className="font-display text-2xl text-ink">Bon à savoir</p>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-ink/72">
            <li>Les billets sont horodatés à la journée et restent modifiables sur demande.</li>
            <li>Les gratuités s&rsquo;obtiennent à l&rsquo;accueil sur présentation d&rsquo;un justificatif.</li>
            <li>Un e-mail de confirmation simulé est généré à la validation.</li>
          </ul>
        </div>

        {confirmation ? (
          <div className="rounded-[1.75rem] border border-faience/10 bg-faience p-6 text-white shadow-card">
            <p className="text-xs uppercase tracking-[0.28em] text-white/80">Confirmation</p>
            <p className="mt-3 font-display text-3xl">{confirmation.reference}</p>
            <p className="mt-4 text-sm leading-7 text-white/80">{confirmation.message}</p>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
