import { SectionHeading } from "@/components/sections/section-heading";
import { imageManifest } from "@/data/images";
import { siteSettings } from "@/data/site";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(
  "Mentions légales",
  "Mentions légales, politique de confidentialité, cookies et informations RGPD du site.",
  "/mentions-legales",
);

export default function LegalPage() {
  return (
    <div className="content-grid py-16">
      <SectionHeading
        eyebrow="Informations légales"
        title="Mentions légales et politique de confidentialité"
        description="Textes génériques crédibles, adaptés à une démonstration institutionnelle sérieuse et facilement remplaçables."
      />

      <div className="mt-10 grid gap-8">
        <section className="rounded-[1.75rem] border border-faience/10 bg-white p-8 shadow-card">
          <h2 className="font-display text-3xl text-ink">Éditeur du site</h2>
          <div className="mt-4 space-y-3 text-sm leading-7 text-ink/72">
            <p>{siteSettings.name}</p>
            <p>
              {siteSettings.address}, {siteSettings.postalCode} {siteSettings.city}
            </p>
            <p>{siteSettings.phone}</p>
            <p>{siteSettings.email}</p>
            <p>Directrice de la publication: Claire Heller</p>
          </div>
        </section>

        <section className="rounded-[1.75rem] border border-faience/10 bg-white p-8 shadow-card">
          <h2 className="font-display text-3xl text-ink">Protection des données</h2>
          <div className="mt-4 space-y-4 text-sm leading-7 text-ink/72">
            <p>
              Les formulaires de contact, de newsletter et de billetterie collectent uniquement les
              données nécessaires au traitement de la demande. Ces informations ne sont ni revendues
              ni utilisées à d&rsquo;autres fins dans le cadre de cette démonstration.
            </p>
            <p>
              Conformément au RGPD, vous disposez d&rsquo;un droit d&rsquo;accès, de rectification, de suppression
              et d&rsquo;opposition relatif à vos données personnelles en écrivant à {siteSettings.email}.
            </p>
          </div>
        </section>

        <section className="rounded-[1.75rem] border border-faience/10 bg-white p-8 shadow-card">
          <h2 className="font-display text-3xl text-ink">Cookies et mesures d&rsquo;audience</h2>
          <div className="mt-4 space-y-4 text-sm leading-7 text-ink/72">
            <p>
              Ce site de démonstration n&rsquo;active aucun traceur publicitaire. Des cookies techniques
              locaux peuvent être utilisés pour conserver l&rsquo;état de la billetterie simulée.
            </p>
            <p>
              Toute intégration future d&rsquo;un outil de mesure d&rsquo;audience ou d&rsquo;un gestionnaire de
              consentement devra être documentée et configurée selon la réglementation en vigueur.
            </p>
          </div>
        </section>

        <section className="rounded-[1.75rem] border border-faience/10 bg-white p-8 shadow-card">
          <h2 className="font-display text-3xl text-ink">Crédits iconographiques</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {imageManifest.map((image) => (
              <article key={image.key} className="rounded-2xl bg-ivory p-4 text-sm text-ink/72">
                <p className="font-semibold text-ink">{image.alt}</p>
                <p className="mt-2">Source: {image.credit}</p>
                <p>Licence: {image.license}</p>
                {image.sourceUrl ? (
                  <a
                    href={image.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex text-faience"
                  >
                    Voir la ressource d&rsquo;origine
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
