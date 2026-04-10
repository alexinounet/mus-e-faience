"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { ContactFormSchema, type ContactFormValues } from "@/lib/schemas";

export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(ContactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
      consent: false,
    },
  });

  async function onSubmit(values: ContactFormValues) {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    if (!response.ok) {
      throw new Error("Le message n'a pas pu être envoyé.");
    }

    reset({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
      consent: false,
    });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 rounded-[1.75rem] border border-faience/10 bg-white p-6 shadow-card">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-ink">Nom et prénom</span>
          <input
            type="text"
            {...register("name")}
            className="w-full rounded-2xl border border-faience/15 bg-ivory px-4 py-3 text-sm text-ink outline-none transition focus:border-faience"
          />
          {errors.name ? (
            <span className="mt-2 block text-sm text-terracotta">{errors.name.message}</span>
          ) : null}
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-ink">Adresse e-mail</span>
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
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-ink">Objet</span>
          <input
            type="text"
            {...register("subject")}
            className="w-full rounded-2xl border border-faience/15 bg-ivory px-4 py-3 text-sm text-ink outline-none transition focus:border-faience"
          />
          {errors.subject ? (
            <span className="mt-2 block text-sm text-terracotta">{errors.subject.message}</span>
          ) : null}
        </label>
      </div>

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-ink">Message</span>
        <textarea
          rows={6}
          {...register("message")}
          className="w-full rounded-[1.5rem] border border-faience/15 bg-ivory px-4 py-3 text-sm text-ink outline-none transition focus:border-faience"
        />
        {errors.message ? (
          <span className="mt-2 block text-sm text-terracotta">{errors.message.message}</span>
        ) : null}
      </label>

      <label className="flex items-start gap-3 rounded-2xl border border-faience/10 bg-ivory p-4 text-sm text-ink/75">
        <input type="checkbox" {...register("consent")} className="mt-1 accent-faience" />
        <span>
          J&rsquo;accepte que les informations transmises soient utilisées pour traiter ma demande et y
          répondre.
        </span>
      </label>
      {errors.consent ? (
        <span className="block text-sm text-terracotta">{errors.consent.message}</span>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex rounded-full bg-faience px-5 py-3 text-sm font-semibold text-white transition hover:bg-faience/90"
      >
        {isSubmitting ? "Envoi en cours..." : "Envoyer le message"}
      </button>

      {isSubmitSuccessful ? (
        <p className="text-sm text-ink/70">
          Merci. Votre message a bien été transmis à l&rsquo;équipe du musée.
        </p>
      ) : null}
    </form>
  );
}
