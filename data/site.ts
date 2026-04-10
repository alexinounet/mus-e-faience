import { images } from "@/data/images";
import type {
  FaqItem,
  HighlightStat,
  NavItem,
  SiteSettings,
  TeamMember,
  TicketType,
  TimelineItem,
  ValueItem,
} from "@/lib/types";

export const siteSettings: SiteSettings = {
  name: "Musée International de la Faïence",
  shortName: "MIF",
  tagline: "Patrimoines de terre, de feu et d'émail aux portes de Strasbourg",
  description:
    "Institution culturelle dédiée à la faïence, à la céramique et aux arts décoratifs, entre héritage alsacien, collections européennes et médiation contemporaine.",
  address: "18 promenade des Potiers",
  postalCode: "67200",
  city: "Strasbourg",
  phone: "+33 (0)3 88 10 24 60",
  email: "bonjour@musee-faience.fr",
};

export const navItems: NavItem[] = [
  { href: "/", label: "Accueil" },
  { href: "/musee", label: "Le musée" },
  { href: "/collections", label: "Collections" },
  { href: "/expositions", label: "Expositions" },
  { href: "/visiter", label: "Visiter" },
  { href: "/ateliers-evenements", label: "Ateliers & événements" },
  { href: "/actualites", label: "Actualités" },
  { href: "/contact", label: "Contact" },
];

export const footerNavigation = [
  {
    title: "Découvrir",
    links: [
      { href: "/musee", label: "Histoire et mission" },
      { href: "/collections", label: "Collections permanentes" },
      { href: "/expositions", label: "Expositions" },
    ],
  },
  {
    title: "Préparer sa visite",
    links: [
      { href: "/visiter", label: "Horaires et accès" },
      { href: "/billetterie", label: "Billetterie" },
      { href: "/contact", label: "Nous écrire" },
    ],
  },
  {
    title: "Informations",
    links: [
      { href: "/actualites", label: "Journal du musée" },
      { href: "/ateliers-evenements", label: "Ateliers & événements" },
      { href: "/mentions-legales", label: "Mentions légales" },
    ],
  },
];

export const homeStats: HighlightStat[] = [
  { value: "3 200", label: "œuvres et objets céramiques" },
  { value: "450 m²", label: "de parcours d'exposition permanente" },
  { value: "52", label: "rendez-vous de médiation par an" },
  { value: "4 siècles", label: "d'histoire de la faïence racontés" },
];

export const quickVisitFacts = [
  "Ouvert du mardi au dimanche, de 10 h à 18 h",
  "Dernière entrée 45 minutes avant la fermeture",
  "Tram D, arrêt Poteries, à 7 minutes à pied",
  "Réservation conseillée pour les ateliers et visites guidées",
];

export const museumTimeline: TimelineItem[] = [
  {
    year: "1889",
    title: "Un premier noyau de collection",
    description:
      "Des collectionneurs et érudits alsaciens réunissent faïences de table, carreaux et pièces d'apparat issues des ateliers du Rhin.",
  },
  {
    year: "1956",
    title: "Naissance du fonds régional",
    description:
      "Un programme de dépôts et d'acquisitions documente les manufactures strasbourgeoises et les échanges avec l'Europe du Nord.",
  },
  {
    year: "1998",
    title: "Le projet muséal prend forme",
    description:
      "Le futur musée se pense comme un lieu de conservation, de transmission et d'expérimentation autour des arts du feu.",
  },
  {
    year: "2018",
    title: "Ouverture au public",
    description:
      "Le parcours permanent associe œuvres anciennes, ressources pédagogiques et gestes d'atelier pour une lecture vivante de la faïence.",
  },
  {
    year: "2026",
    title: "Un nouveau cycle éditorial",
    description:
      "Le musée affirme sa vocation internationale en croisant les patrimoines alsaciens, les collections européennes et la création contemporaine.",
  },
];

export const teamMembers: TeamMember[] = [
  {
    name: "Claire Heller",
    role: "Directrice",
    bio: "Historienne des arts décoratifs, elle pilote le projet scientifique et culturel du musée depuis 2021.",
  },
  {
    name: "Julien Pfeiffer",
    role: "Responsable des collections",
    bio: "Il coordonne l'inventaire, les restaurations et la documentation des œuvres en céramique européenne.",
  },
  {
    name: "Nadia Rivière",
    role: "Cheffe de la médiation",
    bio: "Elle conçoit les visites, les ateliers et les dispositifs sensibles à destination des familles, des scolaires et des adultes.",
  },
];

export const museumValues: ValueItem[] = [
  {
    title: "Conserver",
    description:
      "Étudier et préserver des œuvres fragiles qui racontent l'évolution des usages, des techniques et des goûts.",
  },
  {
    title: "Transmettre",
    description:
      "Faire dialoguer expertise scientifique, gestes d'atelier et plaisir de la visite dans une approche accessible.",
  },
  {
    title: "Médiatiser",
    description:
      "Créer des parcours intelligibles, sensibles et incarnés pour tous les publics, du premier regard à l'amateur éclairé.",
  },
  {
    title: "Ancrer",
    description:
      "Inscrire la faïence dans l'histoire régionale du Rhin supérieur et dans les circulations européennes des savoir-faire.",
  },
];

export const ticketTypes: TicketType[] = [
  {
    id: "plein",
    label: "Plein tarif",
    price: 12,
    description: "Accès aux collections permanentes et à l'exposition du moment.",
  },
  {
    id: "reduit",
    label: "Tarif réduit",
    price: 8,
    description: "Étudiants, demandeurs d'emploi, seniors et partenaires culturels.",
  },
  {
    id: "jeune",
    label: "Jeune visiteur",
    price: 5,
    description: "Pour les 12-18 ans, hors groupes scolaires.",
  },
  {
    id: "famille",
    label: "Pass famille",
    price: 28,
    description: "Deux adultes et jusqu'à trois enfants, incluant un livret-jeu.",
  },
];

export const faqItems: FaqItem[] = [
  {
    question: "Faut-il réserver pour les collections permanentes ?",
    answer:
      "La réservation n'est pas obligatoire pour la visite libre, mais elle est recommandée pendant les week-ends, les vacances scolaires et les périodes d'exposition temporaire.",
  },
  {
    question: "Le musée est-il accessible aux personnes à mobilité réduite ?",
    answer:
      "Oui. L'ensemble des espaces ouverts au public est desservi par ascenseur, avec prêt de sièges-cannes et boucle magnétique à l'accueil.",
  },
  {
    question: "Peut-on venir avec des enfants ?",
    answer:
      "Oui. Des livrets-jeux, visites en famille et ateliers sont proposés tout au long de l'année à partir de 5 ans.",
  },
  {
    question: "La photographie est-elle autorisée ?",
    answer:
      "La photographie sans flash est autorisée dans les salles permanentes, sauf indication contraire pour certaines œuvres ou prêts temporaires.",
  },
  {
    question: "Combien de temps faut-il prévoir pour la visite ?",
    answer:
      "Comptez entre 1 h 15 et 1 h 45 pour découvrir l'ensemble du parcours permanent et l'exposition en cours dans de bonnes conditions.",
  },
];

export const homeGallery = [
  images.faiencePlate,
  images.winterGarden,
  images.vaseSarreguemines,
  images.blueTile,
];

export const heroEditorialImage = images.heroRohan;
export const museumEditorialImage = images.winterGarden;
export const localContextImage = images.petiteFrance;
