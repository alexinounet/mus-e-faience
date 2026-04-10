import { images } from "@/data/images";
import type { ExhibitionItem } from "@/lib/types";

export const exhibitionItems: ExhibitionItem[] = [
  {
    slug: "bleu-souverain",
    status: "ongoing",
    title: "Bleu souverain. La faïence de Strasbourg à l'épreuve du feu",
    startDate: "2026-02-14",
    endDate: "2026-09-27",
    location: "Grandes salles temporaires",
    image: images.heroRohan,
    excerpt:
      "Un parcours sur la couleur bleue, la maîtrise de l'émail et la circulation des modèles entre Strasbourg, Delft et Rouen.",
    highlights: [
      "45 œuvres rares et documents d'atelier",
      "Un cabinet de pigments et matières",
      "Parcours famille avec manipulations tactiles",
    ],
    body: [
      {
        heading: "Une couleur manifeste",
        paragraphs: [
          "L'exposition raconte comment le bleu est devenu une signature visuelle dans la faïence européenne, entre prestige, imitation et invention locale.",
          "À Strasbourg, il structure des décors floraux, architecturaux et parfois narratifs, révélant l'aisance technique des ateliers.",
        ],
      },
      {
        heading: "Le feu comme révélateur",
        paragraphs: [
          "Des échantillons, outils et démonstrations expliquent le rôle de la cuisson dans la stabilité des pigments et l'éclat des surfaces.",
          "Un dispositif pédagogique montre les étapes de préparation de l'émail stannifère, de la terre à la sortie du four.",
        ],
      },
    ],
  },
  {
    slug: "la-table-et-le-monde",
    status: "upcoming",
    title: "La table et le monde. Voyager par les services de faïence",
    startDate: "2026-10-17",
    endDate: "2027-03-14",
    location: "Galerie haute",
    image: images.faiencePlate,
    excerpt:
      "Un regard sur la manière dont les décors de table racontent les routes, les ports, les jardins et les imaginaires du lointain.",
    highlights: [
      "Services de table du XVIIIe au XXe siècle",
      "Cartes des échanges commerciaux",
      "Focus sur les arts de recevoir",
    ],
    body: [
      {
        heading: "Manger, montrer, raconter",
        paragraphs: [
          "Les services de faïence ne se limitent pas à l'usage. Ils composent un théâtre domestique, porteur de signes sociaux et d'images du monde.",
          "L'exposition suit l'apparition de paysages, animaux exotiques et motifs botaniques dans les arts de la table.",
        ],
      },
    ],
  },
  {
    slug: "motifs-du-rhin",
    status: "upcoming",
    title: "Motifs du Rhin. Carreaux, frises et décors d'architecture",
    startDate: "2027-04-10",
    endDate: "2027-09-12",
    location: "Cabinet des décors",
    image: images.blueTile,
    excerpt:
      "Une immersion dans la céramique architecturale et les motifs répétitifs qui ont habillé halls, cuisines et façades.",
    highlights: [
      "Panneaux muraux et relevés de décors",
      "Projection sur les intérieurs alsaciens",
      "Atelier motif pour le jeune public",
    ],
    body: [
      {
        heading: "Le décor dans l'espace",
        paragraphs: [
          "La faïence façonne aussi le lieu. Les carreaux et frises rythment l'architecture, protègent les surfaces et signent un goût régional raffiné.",
        ],
      },
    ],
  },
  {
    slug: "gestes-d-atelier",
    status: "past",
    title: "Gestes d'atelier. Tourner, émailler, peindre",
    startDate: "2025-04-05",
    endDate: "2025-09-21",
    location: "Atelier pédagogique",
    image: images.potteryWorkshop,
    excerpt:
      "Une exposition-laboratoire consacrée aux savoir-faire, aux outils et aux temporalités de fabrication.",
    highlights: [
      "Démonstrations filmées",
      "Postes de manipulation",
      "Parcours métiers",
    ],
    body: [
      {
        heading: "Le métier au centre",
        paragraphs: [
          "Cette exposition a replacé la main, le four et la répétition des gestes au cœur du récit muséal.",
        ],
      },
    ],
  },
  {
    slug: "salons-de-faience",
    status: "past",
    title: "Salons de faïence. Décorer l'intérieur bourgeois",
    startDate: "2024-10-12",
    endDate: "2025-02-16",
    location: "Salles temporaires",
    image: images.galleryVisitors,
    excerpt:
      "Vases, jardinières, panneaux et pendules mettaient en scène l'essor des intérieurs élégants entre 1880 et 1930.",
    highlights: [
      "Objets de salon et arts de vivre",
      "Dialogue avec le mobilier",
      "Photographies d'intérieurs",
    ],
    body: [
      {
        heading: "Habiter avec la céramique",
        paragraphs: [
          "Le parcours montrait la place de la faïence dans les pièces de réception, entre décor et démonstration sociale.",
        ],
      },
    ],
  },
  {
    slug: "la-fabrique-des-motifs",
    status: "past",
    title: "La fabrique des motifs",
    startDate: "2024-03-02",
    endDate: "2024-08-25",
    location: "Cabinet graphique",
    image: images.traditionalPlate,
    excerpt:
      "Un focus sur les carnets de modèles, les gravures, les transferts et l'invention des décors sériels.",
    highlights: [
      "Planches d'atelier",
      "Comparaison de motifs européens",
      "Espace de dessin",
    ],
    body: [
      {
        heading: "Dessiner avant de cuire",
        paragraphs: [
          "La création des décors apparaissait comme un maillon essentiel entre imagination, reproductibilité et exigence technique.",
        ],
      },
    ],
  },
];
