"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { NewsletterFormSchema, type NewsletterFormValues } from "@/lib/schemas";
import { cn } from "@/lib/utils";

type NewsletterFormProps = {
  variant?: "light" | "dark";
};

const interestOptions = ["Expositions", "Ateliers", "Actualités"];

export function NewsletterForm({ variant = "light" }: NewsletterFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<NewsletterFormValues>({
    resolver: zodResolver(NewsletterFormSchema),
    defaultValues: {
      email: "",
      interests: ["Expositions"],
    },
  });

  async function onSubmit(values: NewsletterFormValues) {
    const response = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    if (!response.ok) {
      throw new Error("La demande n'a pas pu être envoyée.");
    }

    reset({
      email: "",
      interests: ["Expositions"],
    });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <label className="block">
        <span
          className={cn(
            "mb-2 block text-sm font-medium",
            variant === "dark" ? "text-white" : "text-ink",
          )}
        >
          Adresse e-mail
        </span>
        <input
          type="email"
          {...register("email")}
          placeholder="vous@exemple.fr"
          className={cn(
            "w-full rounded-2xl border px-4 py-3 text-sm outline-none transition",
            variant === "dark"
              ? "border-white/15 bg-white/10 text-white placeholder:text-white/45 focus:border-sand"
              : "border-faience/15 bg-white text-ink focus:border-faience",
          )}
        />
        {errors.email ? (
          <span className="mt-2 block text-sm text-terracotta">{errors.email.message}</span>
        ) : null}
      </label>

      <fieldset>
        <legend
          className={cn(
            "mb-2 text-sm font-medium",
            variant === "dark" ? "text-white" : "text-ink",
          )}
        >
          Je souhaite recevoir
        </legend>
        <div className="flex flex-wrap gap-3">
          {interestOptions.map((option) => (
            <label
              key={option}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm",
                variant === "dark"
                  ? "border-white/15 text-white/80"
                  : "border-faience/15 text-ink/80",
              )}
            >
              <input
                type="checkbox"
                value={option}
                {...register("interests")}
                className="accent-faience"
              />
              {option}
            </label>
          ))}
        </div>
        {errors.interests ? (
          <span className="mt-2 block text-sm text-terracotta">{errors.interests.message}</span>
        ) : null}
      </fieldset>

      <button
        type="submit"
        disabled={isSubmitting}
        className={cn(
          "inline-flex rounded-full px-5 py-3 text-sm font-semibold transition",
          variant === "dark"
            ? "bg-sand text-ink hover:bg-sand/90"
            : "bg-faience text-white hover:bg-faience/90",
        )}
      >
        {isSubmitting ? "Envoi en cours..." : "S'inscrire à la newsletter"}
      </button>

      {isSubmitSuccessful ? (
        <p className={cn("text-sm", variant === "dark" ? "text-white/80" : "text-ink/70")}>
          Inscription enregistrée. Vous recevrez bientôt la prochaine lettre du musée.
        </p>
      ) : null}
    </form>
  );
}
