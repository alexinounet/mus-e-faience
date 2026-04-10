export type NavItem = {
  href: string;
  label: string;
};

export type ImageAsset = {
  src: string;
  alt: string;
  caption?: string;
  credit: string;
  license: string;
  placeholder?: boolean;
  sourceUrl?: string;
};

export type SiteSettings = {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  address: string;
  postalCode: string;
  city: string;
  phone: string;
  email: string;
};

export type HighlightStat = {
  value: string;
  label: string;
};

export type TimelineItem = {
  year: string;
  title: string;
  description: string;
};

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
};

export type ValueItem = {
  title: string;
  description: string;
};

export type CollectionItem = {
  slug: string;
  title: string;
  category: string;
  period: string;
  origin: string;
  material: string;
  dimensions: string;
  image: ImageAsset;
  summary: string;
  story: string[];
  tags: string[];
};

export type ExhibitionStatus = "ongoing" | "upcoming" | "past";

export type ContentSection = {
  heading: string;
  paragraphs: string[];
};

export type ExhibitionItem = {
  slug: string;
  status: ExhibitionStatus;
  title: string;
  startDate: string;
  endDate: string;
  location: string;
  image: ImageAsset;
  excerpt: string;
  body: ContentSection[];
  highlights: string[];
};

export type NewsPost = {
  slug: string;
  title: string;
  publishedAt: string;
  category: string;
  excerpt: string;
  coverImage: ImageAsset;
  body: ContentSection[];
  tags: string[];
};

export type EventRegistrationMode = "contact" | "ticketing";

export type EventItem = {
  slug: string;
  title: string;
  audience: string;
  date: string;
  duration: string;
  capacity: number;
  price: string;
  image: ImageAsset;
  registrationMode: EventRegistrationMode;
  summary: string;
  location: string;
};

export type TicketType = {
  id: string;
  label: string;
  price: number;
  description: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};
