import type { ImageAsset } from "@/lib/types";

export const images = {
  heroRohan: {
    src: "/images/hero-palais-rohan-strasbourg.jpg",
    alt: "Façade du palais Rohan sur l'Ill, à Strasbourg",
    caption: "Une architecture de pierre et de lumière qui inspire le parcours du musée.",
    credit: "Wikimedia Commons",
    license: "CC BY-SA 3.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Palais_Rohan,_fa%C3%A7ade.jpg",
  },
  winterGarden: {
    src: "/images/musee-jardin-hiver-sarreguemines.jpg",
    alt: "Jardin d'hiver du musée de la faïence de Sarreguemines",
    caption: "Un décor de verrière et de céramique évoquant la dimension immersive du lieu.",
    credit: "Wikimedia Commons",
    license: "CC BY 4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Jardin_d%27hiver_de_Sarreguemines.jpg",
  },
  petiteFrance: {
    src: "/images/petite-france-strasbourg.jpg",
    alt: "Maisons à colombages dans la Petite France à Strasbourg",
    credit: "Wikimedia Commons",
    license: "CC BY-SA 2.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Half-timbered_Houses_in_Strasbourg_-_Flickr_-_Matthias_Ripp.jpg",
  },
  faiencePlate: {
    src: "/images/collections-faience-plate-01.jpg",
    alt: "Assiette en faïence exposée en vitrine de musée",
    caption: "Le décor peint et l'émail stannifère composent le vocabulaire intime des arts de la table.",
    credit: "Wikimedia Commons",
    license: "CC0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Faience_Plate_(28140229773).jpg",
  },
  rouenPlate: {
    src: "/images/collections-rouen-plate-02.jpg",
    alt: "Assiette de faïence de Rouen, vers 1730",
    credit: "Wikimedia Commons",
    license: "CC BY-SA 3.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Rouen_faience_plate_circa_1730.jpg",
  },
  traditionalPlate: {
    src: "/images/collections-traditional-plate-03.jpg",
    alt: "Plat en majolique de style traditionnel de Faenza",
    credit: "Wikimedia Commons",
    license: "CC BY-SA 2.5",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Faience_Plate_Traditional.jpg",
  },
  vaseFragment: {
    src: "/images/collections-vase-fragment-04.jpg",
    alt: "Fragment de vase en faïence égyptienne, vue de détail",
    credit: "MET Open Access / Wikimedia Commons",
    license: "CC0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Faience_vase_fragment_MET_DP121792.jpg",
  },
  vaseSarreguemines: {
    src: "/images/collections-vase-sarreguemines-05.jpg",
    alt: "Vase en faïence de Sarreguemines",
    credit: "Wikimedia Commons",
    license: "Domaine public",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Vase_Sarreguemines.JPG",
  },
  museumGarden: {
    src: "/images/musee-faience-garden-06.jpg",
    alt: "Jardin d'hiver du musée de la faïence de Sarreguemines",
    credit: "Wikimedia Commons",
    license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Musee_faience_1.jpg",
  },
  potteryWorkshop: {
    src: "/images/atelier-pottery-workshop-07.jpg",
    alt: "Atelier de poterie traditionnel avec un artisan au travail",
    credit: "Wikimedia Commons",
    license: "CC BY-SA 4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Pottery_workshop,_Damalas,_Naxos,_177304.jpg",
  },
  potteryDemo: {
    src: "/images/atelier-pottery-demo-08.jpg",
    alt: "Atelier de poterie avec démonstration de modelage",
    credit: "Wikimedia Commons",
    license: "CC BY 4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Pottery_workshop_-_Wikimania_2024.jpg",
  },
  pottersWheel: {
    src: "/images/atelier-potters-wheel-09.jpg",
    alt: "Tour de potier électrique prêt pour le façonnage",
    credit: "Wikimedia Commons",
    license: "CC BY-SA 4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Electric_potter%27s_wheel.jpg",
  },
  galleryVisitors: {
    src: "/images/exhibition-gallery-visitors-10.jpg",
    alt: "Galerie de musée avec vitrines et visiteurs",
    credit: "Wikimedia Commons / Smithsonian",
    license: "CC BY-SA 3.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Modern_and_contemporary_art_galleries.JPG",
  },
  tramPoteries: {
    src: "/images/visiter-tram-poteries-11.jpg",
    alt: "Arrêt de tram Poteries à Strasbourg",
    credit: "Wikimedia Commons",
    license: "CC BY-SA 3.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Station_Poteries_Tram_D_Strasbourg_191013.jpg",
  },
  blueTile: {
    src: "/images/decor-blue-ceramic-tile-12.jpg",
    alt: "Carreau de céramique bleu, détail décoratif de musée",
    credit: "Wikimedia Commons",
    license: "CC0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Blue_ceramic_tile_at_the_National_Museum_of_Scotland,_pic3.JPG",
  },
  placeholder: {
    src: "/images/placeholder-premium.svg",
    alt: "Composition graphique inspirée des motifs de faïence",
    credit: "Création locale",
    license: "Usage interne",
    placeholder: true,
  },
} satisfies Record<string, ImageAsset>;

export const imageManifest: Array<ImageAsset & { key: string }> = Object.entries(images).map(
  ([key, image]) => ({
    key,
    ...image,
  }),
);
