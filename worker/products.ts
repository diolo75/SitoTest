import type { ProductDetail, ProductSummary } from "../src/types";

const imageUrl = (photo: string) =>
  `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=960&q=85`;

export const products: ProductDetail[] = [
  {
    slug: "lampada-sera",
    name: "Lampada Sera",
    category: "Casa",
    price: 89,
    imageUrl: imageUrl("photo-1507473885765-e6ed057f782c"),
    imageAlt: "Lampada da tavolo dalla luce calda",
    shortDescription: "Una luce morbida per i momenti di quiete.",
    description:
      "Una lampada da tavolo dalle linee essenziali, pensata per accompagnare la lettura o creare una luce tranquilla a fine giornata.",
    details: [
      { label: "Materiali", value: "Metallo verniciato e vetro opalino" },
      { label: "Dimensioni", value: "34 × 18 cm" },
      { label: "Colore", value: "Verde salvia" },
    ],
  },
  {
    slug: "vaso-riva",
    name: "Vaso Riva",
    category: "Casa",
    price: 38,
    imageUrl: imageUrl("photo-1485955900006-10f4d324d411"),
    imageAlt: "Pianta verde in un vaso su un tavolo",
    shortDescription: "Una forma semplice per dare spazio al verde.",
    description:
      "Un vaso compatto con una finitura materica e una silhouette pulita. Sta bene da solo o insieme ai tuoi oggetti preferiti.",
    details: [
      { label: "Materiali", value: "Ceramica smaltata" },
      { label: "Dimensioni", value: "16 × 20 cm" },
      { label: "Colore", value: "Sabbia" },
    ],
  },
  {
    slug: "tazza-bruma",
    name: "Tazza Bruma",
    category: "Tavola",
    price: 24,
    imageUrl: imageUrl("photo-1514228742587-6b1558fcca3d"),
    imageAlt: "Tazza in ceramica per una bevanda calda",
    shortDescription: "Il tuo rituale preferito, in ceramica.",
    description:
      "Una tazza dalla forma comoda e leggermente irregolare, realizzata per rendere speciale anche la pausa più breve.",
    details: [
      { label: "Materiali", value: "Ceramica" },
      { label: "Capacità", value: "320 ml" },
      { label: "Colore", value: "Crema e blu notte" },
    ],
  },
  {
    slug: "zaino-passo",
    name: "Zaino Passo",
    category: "Accessori",
    price: 64,
    imageUrl: imageUrl("photo-1553062407-98eeb64c6a62"),
    imageAlt: "Zaino da viaggio dal design essenziale",
    shortDescription: "Tutto l’essenziale, sempre a portata di mano.",
    description:
      "Uno zaino leggero con una forma essenziale e tasche organizzate. Pensato per accompagnarti nelle giornate in movimento.",
    details: [
      { label: "Materiali", value: "Tessuto riciclato e cotone" },
      { label: "Capacità", value: "18 litri" },
      { label: "Colore", value: "Carbone" },
    ],
  },
  {
    slug: "cuffie-alba",
    name: "Cuffie Alba",
    category: "Tecnologia",
    price: 119,
    imageUrl: imageUrl("photo-1505740420928-5e560c06d30e"),
    imageAlt: "Cuffie over-ear in tonalità scura",
    shortDescription: "Un piccolo spazio tutto per la tua musica.",
    description:
      "Cuffie over-ear immaginarie con padiglioni morbidi e un profilo sobrio, ideate per ascoltare con calma a casa o in viaggio.",
    details: [
      { label: "Connessione", value: "Bluetooth" },
      { label: "Autonomia", value: "Fino a 28 ore" },
      { label: "Colore", value: "Grafite" },
    ],
  },
  {
    slug: "orologio-traccia",
    name: "Orologio Traccia",
    category: "Accessori",
    price: 95,
    imageUrl: imageUrl("photo-1523275335684-37898b6baf30"),
    imageAlt: "Orologio da polso dal quadrante minimalista",
    shortDescription: "Linee pulite per tenere il tempo a modo tuo.",
    description:
      "Un orologio minimale con quadrante leggibile e cinturino morbido. Un accessorio discreto, facile da abbinare ogni giorno.",
    details: [
      { label: "Cassa", value: "Acciaio, 38 mm" },
      { label: "Cinturino", value: "Pelle vegana" },
      { label: "Colore", value: "Argento e nocciola" },
    ],
  },
];

export const productSummaries: ProductSummary[] = products.map((product) => ({
  slug: product.slug,
  name: product.name,
  category: product.category,
  price: product.price,
  imageUrl: product.imageUrl,
  imageAlt: product.imageAlt,
  shortDescription: product.shortDescription,
}));
