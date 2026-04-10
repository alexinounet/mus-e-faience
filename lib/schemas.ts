import { z } from "zod";

export const ContactFormSchema = z.object({
  name: z.string().min(2, "Veuillez indiquer votre nom."),
  email: z.email("Veuillez saisir une adresse e-mail valide."),
  phone: z.string().optional(),
  subject: z.string().min(3, "Veuillez préciser l'objet de votre message."),
  message: z
    .string()
    .min(20, "Votre message doit contenir au moins 20 caractères."),
  consent: z.boolean().refine((value) => value, {
    message: "Vous devez accepter le traitement de vos données.",
  }),
});

export const NewsletterFormSchema = z.object({
  email: z.email("Veuillez saisir une adresse e-mail valide."),
  interests: z.array(z.string()).min(1, "Choisissez au moins un centre d'intérêt."),
});

export const TicketOrderSchema = z.object({
  visitDate: z.string().min(1, "Veuillez choisir une date de visite."),
  ticketType: z.string().min(1, "Veuillez sélectionner un tarif."),
  quantity: z.number().int().min(1).max(10),
  fullName: z.string().min(2, "Veuillez indiquer le nom de la réservation."),
  email: z.email("Veuillez saisir une adresse e-mail valide."),
  phone: z.string().min(6, "Veuillez indiquer un numéro de téléphone."),
  notes: z.string().max(240).optional(),
  consent: z.boolean().refine((value) => value, {
    message: "Vous devez accepter les conditions de réservation.",
  }),
});

export type ContactFormValues = z.infer<typeof ContactFormSchema>;
export type NewsletterFormValues = z.infer<typeof NewsletterFormSchema>;
export type TicketOrderValues = z.infer<typeof TicketOrderSchema>;
