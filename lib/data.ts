export const business = {
  name: "NK Sethia & Sons",
  tagline: "Tezpur's Trusted House of Fabric & Apparel",
  shortAbout:
    "A legacy clothing wholesaler serving families, retailers and institutions across Assam with curated quality and unmatched value.",
  phone: "+91 97065 31220",
  phoneHref: "tel:+919706531220",
  whatsappHref: "https://wa.me/919706531220",
  email: "info@nksethia.example",
  address: {
    line1: "Mahatma Gandhi Road, inside JAIN MARKET",
    line2: "Last building, opp. Kabbis, Mahabhairab",
    city: "Tezpur, Assam 784001",
  },
  hours: [
    { day: "Monday – Saturday", time: "9:00 AM – 8:00 PM" },
    { day: "Sunday", time: "10:00 AM – 6:00 PM" },
  ],
  rating: 4.7,
  reviewCount: 98,
  mapEmbed:
    "https://www.google.com/maps?q=NK+Sethia+%26+Sons+Tezpur&output=embed",
  mapLink: "https://maps.google.com/?q=NK+Sethia+%26+Sons+Tezpur",
};

export const navLinks = [
  { label: "Collections", href: "#collections" },
  { label: "Heritage", href: "#heritage" },
  { label: "Visit Us", href: "#contact" },
];

export type Collection = {
  title: string;
  blurb: string;
  image: string;
  accent: string;
};

export const collections: Collection[] = [
  {
    title: "Men's Clothing",
    blurb:
      "Shirts, trousers, ethnic and formal wear curated for every occasion.",
    image:
      "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=1200&q=80",
    accent: "from-amber-200/30 to-amber-500/10",
  },
  {
    title: "Women's Apparel",
    blurb:
      "Tops, kurtis, lingerie and seasonal collections in premium fabric.",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80",
    accent: "from-rose-200/30 to-amber-300/10",
  },
  {
    title: "Kids' Wear",
    blurb:
      "Soft, durable and stylish — built for every season and milestone.",
    image:
      "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=1200&q=80",
    accent: "from-sky-200/30 to-amber-200/10",
  },
  {
    title: "Baby Essentials",
    blurb:
      "Tender-skin friendly cottons and complete sets for the littlest ones.",
    image:
      "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1200&q=80",
    accent: "from-pink-200/30 to-amber-200/10",
  },
  {
    title: "Winter Collection",
    blurb:
      "Coats, jackets and layers — celebrated as Tezpur's best winter range.",
    image:
      "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=1200&q=80",
    accent: "from-indigo-200/30 to-amber-200/10",
  },
  {
    title: "Uniforms & Institutional",
    blurb:
      "School, corporate and bulk uniform supply with reliable consistency.",
    image:
      "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=1200&q=80",
    accent: "from-emerald-200/30 to-amber-200/10",
  },
];

export const stats = [
  { value: "4.7", label: "Google Rating", suffix: "★" },
  { value: "98+", label: "Verified Reviews" },
  { value: "10K+", label: "Happy Customers" },
  { value: "25+", label: "Years of Trust" },
];

export const heritage = {
  eyebrow: "Our Heritage",
  title: "Built on trust. Tailored with care.",
  body: [
    "For over two decades, NK Sethia & Sons has been a name Tezpur turns to when quality, value and service matter together. From a single counter in Jain Market to a full-spectrum clothing house, our journey has been stitched together by the families and retailers who keep coming back.",
    "Every garment on our shelves is hand-picked for its weave, finish and fit — because in our trade, the fabric speaks first. We balance tradition with the seasons, stocking the regional favourites alongside fresh contemporary lines.",
  ],
  image:
    "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1400&q=80",
};
