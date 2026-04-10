import { ContactForm } from "@/components/forms/contact-form";
import { MapEmbed } from "@/components/sections/map-embed";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { siteSettings } from "@/data/site";
import { images } from "@/data/images";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(
  "Contact",
  "Contactez le musée, retrouvez les coordonnées et les informations pratiques.",
  "/contact",
);

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Nous écrire ou préparer un échange avec l'équipe"
        description="Renseignements pratiques, groupes, partenariats, ateliers et informations de visite: l'équipe vous répond."
        image={images.blueTile}
        compact
      />

      <section className="content-grid py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr,1fr]">
          <div>
            <SectionHeading
              eyebrow="Formulaire"
              title="Écrire au musée"
              description="Utilisez ce formulaire pour toute question liée à votre visite, à une réservation de groupe ou à un partenariat."
            />
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>

          <div className="space-y-8">
            <div className="rounded-[1.75rem] border border-faience/10 bg-white p-6 shadow-card">
              <SectionHeading
                eyebrow="Coordonnées"
                title={siteSettings.name}
                description={`${siteSettings.address}, ${siteSettings.postalCode} ${siteSettings.city}`}
              />
              <div className="mt-6 space-y-3 text-sm leading-7 text-ink/72">
                <p>Téléphone: {siteSettings.phone}</p>
                <p>E-mail: {siteSettings.email}</p>
                <p>Accueil du public: mardi-dimanche, 10 h - 18 h</p>
                <p>Service des groupes: sur rendez-vous du lundi au vendredi</p>
              </div>
            </div>

            <MapEmbed title="Plan d'accès et localisation du musée" />
          </div>
        </div>
      </section>
    </>
  );
}
