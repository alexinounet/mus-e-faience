import { images } from "@/data/images";
import type { NewsPost } from "@/lib/types";

export const newsCategories = [
  "Vie du musée",
  "Conservation",
  "Exposition",
  "Ateliers",
  "Partenariats",
];

export const newsPosts: NewsPost[] = [
  {
    slug: "nouveau-parcours-famille",
    title: "Un nouveau parcours famille dans les collections permanentes",
    publishedAt: "2026-04-03",
    category: "Vie du musée",
    excerpt:
      "Le musée déploie un livret-jeu et de nouveaux repères visuels pour accompagner la visite en autonomie dès 6 ans.",
    coverImage: images.winterGarden,
    tags: ["famille", "mediation", "parcours"],
    body: [
      {
        heading: "Une visite pensée pour les regards curieux",
        paragraphs: [
          "Le nouveau parcours famille s'adresse aux visiteurs qui souhaitent découvrir les collections sans renoncer à l'exigence historique du propos.",
          "Il introduit des jeux d'observation, des focus matières et des questions simples pour relier les œuvres à l'expérience quotidienne.",
        ],
      },
    ],
  },
  {
    slug: "restauration-vase-sarreguemines",
    title: "Dans les coulisses de la restauration d'un vase de Sarreguemines",
    publishedAt: "2026-03-21",
    category: "Conservation",
    excerpt:
      "Stabilisation des émaux, nettoyage des dépôts et reprise d'un ancien collage: retour sur un chantier mené dans le laboratoire du musée.",
    coverImage: images.vaseSarreguemines,
    tags: ["restauration", "sarreguemines", "collections"],
    body: [
      {
        heading: "Ralentir pour mieux lire l'objet",
        paragraphs: [
          "Le travail de restauration engage autant l'œuvre que sa compréhension future. Chaque intervention est documentée, mesurée et réversible.",
          "Ce vase, très exposé à la lumière dans son histoire récente, nécessitait un protocole fin afin de préserver sa lisibilité sans surinterprétation.",
        ],
      },
    ],
  },
  {
    slug: "rencontre-autour-du-bleu",
    title: "Rencontre autour du bleu avec la commissaire de l'exposition",
    publishedAt: "2026-03-08",
    category: "Exposition",
    excerpt:
      "Une conversation publique reviendra sur les provenances, les techniques et les usages symboliques du bleu dans la faïence européenne.",
    coverImage: images.heroRohan,
    tags: ["exposition", "conference", "bleu"],
    body: [
      {
        heading: "Un rendez-vous de médiation approfondie",
        paragraphs: [
          "La rencontre ouvrira le chantier scientifique de l'exposition en cours à un large public, à travers des comparaisons d'œuvres et des récits d'atelier.",
        ],
      },
    ],
  },
  {
    slug: "week-end-ateliers-printemps",
    title: "Week-end d'ateliers de printemps pour petits et grands",
    publishedAt: "2026-02-26",
    category: "Ateliers",
    excerpt:
      "Modelage, décor sur carreau, initiation au tournage et visite contée rythmeront deux journées dédiées à la pratique.",
    coverImage: images.potteryDemo,
    tags: ["atelier", "famille", "printemps"],
    body: [
      {
        heading: "Toucher la matière",
        paragraphs: [
          "Le musée propose une programmation où l'apprentissage naît du geste, de l'essai et de la rencontre avec les professionnels de la céramique.",
        ],
      },
    ],
  },
  {
    slug: "partenariat-ecole-arts-decoratifs",
    title: "Un partenariat renforcé avec l'École des arts décoratifs",
    publishedAt: "2026-01-17",
    category: "Partenariats",
    excerpt:
      "Le musée accueillera un cycle de projets d'étudiants autour de la réinterprétation contemporaine des motifs de faïence.",
    coverImage: images.galleryVisitors,
    tags: ["partenariat", "design", "etudiants"],
    body: [
      {
        heading: "Patrimoine et création",
        paragraphs: [
          "Ce partenariat affirme l'ambition du musée: faire de la collection un terrain actif de recherche, d'interprétation et de transmission.",
        ],
      },
    ],
  },
  {
    slug: "nouvelle-signaletique-visiteurs",
    title: "Une nouvelle signalétique pour mieux préparer la visite",
    publishedAt: "2025-12-12",
    category: "Vie du musée",
    excerpt:
      "Des repères plus lisibles facilitent désormais l'arrivée, les parcours accessibles et l'orientation vers les services sur place.",
    coverImage: images.tramPoteries,
    tags: ["visite", "accessibilite", "accueil"],
    body: [
      {
        heading: "Une hospitalité plus claire",
        paragraphs: [
          "Pensée avec des visiteurs réguliers et primo-visiteurs, la nouvelle signalétique accompagne la visite dès l'espace public et jusqu'aux salles d'exposition.",
        ],
      },
    ],
  },
];
