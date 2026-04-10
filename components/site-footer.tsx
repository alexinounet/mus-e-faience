import Link from "next/link";

import { NewsletterForm } from "@/components/forms/newsletter-form";
import { Logo } from "@/components/logo";
import { imageManifest } from "@/data/images";
import { footerNavigation, siteSettings } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-faience/10 bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr,1fr] lg:px-8">
        <div className="space-y-8">
          <Logo className="text-white" />
          <div className="max-w-xl space-y-3 text-sm text-white/70">
            <p>{siteSettings.description}</p>
            <p>
              {siteSettings.address}, {siteSettings.postalCode} {siteSettings.city}
            </p>
            <p>
              <a href={`tel:${siteSettings.phone}`} className="hover:text-white">
                {siteSettings.phone}
              </a>
              {" · "}
              <a href={`mailto:${siteSettings.email}`} className="hover:text-white">
                {siteSettings.email}
              </a>
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6">
            <p className="font-display text-2xl">Lettre du musée</p>
            <p className="mt-2 text-sm text-white/70">
              Recevez les expositions, ateliers et nouvelles acquisitions.
            </p>
            <div className="mt-5">
              <NewsletterForm variant="dark" />
            </div>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          {footerNavigation.map((group) => (
            <div key={group.title}>
              <p className="font-display text-xl">{group.title}</p>
              <div className="mt-4 space-y-3 text-sm text-white/70">
                {group.links.map((link) => (
                  <Link key={link.href} href={link.href} className="block hover:text-white">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}

          <div>
            <p className="font-display text-xl">Crédits iconographiques</p>
            <div className="mt-4 space-y-3 text-sm text-white/70">
              <p>Visuels issus de sources ouvertes, documentés dans le manifeste du projet.</p>
              <p>{imageManifest.length} ressources listées avec licence et source d&rsquo;origine.</p>
              <Link href="/mentions-legales" className="hover:text-white">
                Voir les mentions et la politique de confidentialité
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
