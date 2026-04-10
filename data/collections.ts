import { images } from "@/data/images";
import type { CollectionItem } from "@/lib/types";

export const collectionCategories = [
  "Arts de la table",
  "Pièces d'apparat",
  "Faïence régionale",
  "Carreaux et ornements",
  "Design moderne",
];

export const collectionItems: CollectionItem[] = [
  {
    slug: "assiette-aux-tulipes-de-strasbourg",
    title: "Assiette aux tulipes de Strasbourg",
    category: "Arts de la table",
    period: "Vers 1738",
    origin: "Strasbourg",
    material: "Faïence stannifère peinte en camaïeu bleu",
    dimensions: "Diamètre 24 cm",
    image: images.faiencePlate,
    summary:
      "Une pièce emblématique de la table alsacienne, où le décor floral se déploie avec une grande liberté de pinceau.",
    story: [
      "Cette assiette témoigne de l'essor d'un goût décoratif nourri de circulations européennes et d'un attachement local aux motifs végétaux.",
      "Le revers, volontairement sobre, met en valeur la qualité de l'émail et la finesse de la cuisson.",
    ],
    tags: ["strasbourg", "floral", "bleu", "table"],
  },
  {
    slug: "terrine-aux-mascarons",
    title: "Terrine aux mascarons",
    category: "Pièces d'apparat",
    period: "Vers 1762",
    origin: "Rhin supérieur",
    material: "Faïence moulée, émail blanc et rehauts manganèse",
    dimensions: "32 x 21 cm",
    image: images.traditionalPlate,
    summary:
      "Objet de présentation destiné aux grandes tables, elle révèle le dialogue entre sculpture décorative et usage domestique.",
    story: [
      "Les mascarons modelés sur le couvercle empruntent à l'ornementation architecturale du XVIIIe siècle.",
      "Cette pièce souligne la capacité des ateliers à conjuguer mise en scène sociale et raffinement technique.",
    ],
    tags: ["apparât", "xviiie", "banquet", "moulage"],
  },
  {
    slug: "plat-l-ill-au-printemps",
    title: "Plat d'apparat « L'Ill au printemps »",
    category: "Pièces d'apparat",
    period: "Vers 1775",
    origin: "Alsace",
    material: "Faïence peinte polychrome",
    dimensions: "Diamètre 39 cm",
    image: images.rouenPlate,
    summary:
      "Une scène de paysage stylisée rappelle le rôle de la rivière dans les échanges de modèles et de marchandises.",
    story: [
      "Les couleurs adoucies traduisent un goût pour l'image de cabinet, à la frontière entre service de table et objet de collection.",
      "Le large marli accueille un vocabulaire de rinceaux inspiré des gravures diffusées dans les ateliers.",
    ],
    tags: ["paysage", "polychrome", "alsace"],
  },
  {
    slug: "pot-a-pharmacie-syrupus-rosarum",
    title: "Pot à pharmacie « Syrupus Rosarum »",
    category: "Faïence régionale",
    period: "Vers 1760",
    origin: "Strasbourg",
    material: "Faïence à décor inscrit",
    dimensions: "Hauteur 28 cm",
    image: images.vaseFragment,
    summary:
      "La faïence sert ici les sciences du soin, grâce à une matière stable, lessivable et immédiatement identifiable.",
    story: [
      "Le cartouche central était conçu pour être lu rapidement dans les officines et les hôpitaux.",
      "La présence de ce type d'objet dans les collections rappelle que la céramique est aussi un patrimoine du quotidien et du geste professionnel.",
    ],
    tags: ["pharmacie", "sante", "strasbourg"],
  },
  {
    slug: "carreau-au-rameau-bleu",
    title: "Carreau au rameau bleu",
    category: "Carreaux et ornements",
    period: "Vers 1710",
    origin: "Atelier rhénan",
    material: "Carreau émaillé peint",
    dimensions: "18 x 18 cm",
    image: images.blueTile,
    summary:
      "Un motif modulaire pensé pour composer des décors muraux continus dans les intérieurs bourgeois et les espaces de représentation.",
    story: [
      "Le rameau stylisé s'inscrit dans une logique sérielle, propre aux commandes architecturales.",
      "Présenté isolément, le carreau révèle l'intelligence du dessin répétitif et la profondeur du bleu grand feu.",
    ],
    tags: ["carreau", "motif", "bleu"],
  },
  {
    slug: "vase-des-quatre-saisons",
    title: "Vase des quatre saisons",
    category: "Faïence régionale",
    period: "Vers 1890",
    origin: "Sarreguemines",
    material: "Faïence fine et décor imprimé",
    dimensions: "Hauteur 41 cm",
    image: images.vaseSarreguemines,
    summary:
      "Une pièce de transition entre l'héritage décoratif ancien et les raffinements industriels de la fin du XIXe siècle.",
    story: [
      "Le profil élancé et le décor de saison témoignent d'un goût bourgeois pour les intérieurs fleuris et les objets de salon.",
      "Le vase montre aussi combien les manufactures ont su diffuser des modèles ambitieux à grande échelle.",
    ],
    tags: ["sarreguemines", "vase", "xixe"],
  },
  {
    slug: "service-de-dessert-ruban-vert",
    title: "Service de dessert « Ruban vert »",
    category: "Arts de la table",
    period: "1907",
    origin: "Est de la France",
    material: "Faïence fine, décor au pochoir",
    dimensions: "Ensemble de 12 pièces",
    image: images.faiencePlate,
    summary:
      "Pensé pour la convivialité domestique, cet ensemble conjugue élégance discrète et standardisation moderne.",
    story: [
      "Le ruban vert, à peine souligné, donne au service sa signature graphique sans alourdir l'usage quotidien.",
      "Cette pièce incarne une culture du repas où la mise de table devient un art social complet.",
    ],
    tags: ["dessert", "modernite", "service"],
  },
  {
    slug: "jardiniere-art-nouveau",
    title: "Jardinière Art nouveau",
    category: "Design moderne",
    period: "Vers 1903",
    origin: "Alsace-Lorraine",
    material: "Faïence moulée et glaçure satinée",
    dimensions: "48 x 22 cm",
    image: images.potteryDemo,
    summary:
      "Une forme souple, presque végétale, qui montre l'entrée de la faïence dans les intérieurs modernes du début du XXe siècle.",
    story: [
      "La jardinière traduit une attention nouvelle portée à l'objet décoratif intégré au cadre de vie.",
      "Les courbes et l'asymétrie témoignent d'une sensibilité Art nouveau adaptée à la céramique.",
    ],
    tags: ["art nouveau", "decor", "interieur"],
  },
  {
    slug: "panneau-atelier-du-rhin",
    title: "Panneau ornemental « Atelier du Rhin »",
    category: "Carreaux et ornements",
    period: "1928",
    origin: "Strasbourg",
    material: "Assemblage de carreaux émaillés",
    dimensions: "120 x 80 cm",
    image: images.museumGarden,
    summary:
      "Un panneau mural conçu pour un hall public, à mi-chemin entre décor architectural et manifeste graphique.",
    story: [
      "Les jeux d'échelle et de répétition montrent comment la céramique participe à la construction de l'espace.",
      "Cette œuvre élargit le récit du musée au-delà de l'objet isolé, vers l'environnement décoratif.",
    ],
    tags: ["architecture", "strasbourg", "ornement"],
  },
  {
    slug: "coupe-des-maitres-potiers",
    title: "Coupe des maîtres potiers",
    category: "Pièces d'apparat",
    period: "Vers 1825",
    origin: "Alsace",
    material: "Faïence tournée et peinte",
    dimensions: "Diamètre 28 cm",
    image: images.potteryWorkshop,
    summary:
      "Une coupe de présentation associant virtuosité du tournage et mise en scène du savoir-faire artisanal.",
    story: [
      "Sa forme ouverte offre un terrain privilégié pour les décors de démonstration et les signatures d'atelier.",
      "Elle rappelle que la faïence est autant une culture d'objet qu'une culture de métier.",
    ],
    tags: ["artisanat", "tour", "maitrise"],
  },
];
