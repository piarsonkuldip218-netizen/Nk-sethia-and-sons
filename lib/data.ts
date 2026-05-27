export const business = {
  name: "NK Sethia & Sons",
  shortName: "NK Sethia",
  established: "1985",
  tagline: "Tezpur's House of Fabric",
  shortAbout:
    "A legacy clothing house serving Assam's families, retailers and institutions with curated quality and unmatched value — since 1985.",
  phone: "+91 97065 31220",
  phoneRaw: "9706531220",
  phoneHref: "tel:+919706531220",
  whatsappHref: "https://wa.me/919706531220",
  whatsappText: (collection?: string) =>
    `https://wa.me/919706531220?text=${encodeURIComponent(
      collection
        ? `Hello NK Sethia & Sons, I'd like to enquire about your ${collection} collection.`
        : "Hello NK Sethia & Sons, I'd like to enquire about your collections.",
    )}`,
  email: "info@nksethia.example",
  address: {
    line1: "Mahatma Gandhi Road, inside Jain Market",
    line2: "Last building, opposite Kabbis, Mahabhairab",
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
  { label: "Collections", href: "/#collections" },
  { label: "Heritage", href: "/#heritage" },
  { label: "Visit", href: "/#contact" },
];

export const heroVideo = {
  // Mixkit free fashion video (publicly hostable, no auth)
  src: "https://assets.mixkit.co/videos/preview/mixkit-fashion-photographer-taking-pictures-of-model-39888-large.mp4",
  poster:
    "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=2000&q=80",
};

export type Collection = {
  slug: string;
  title: string;
  category: string;
  blurb: string;
  description: string[];
  hero: string;
  gallery: string[];
  highlights: string[];
  materials: string[];
  badge?: string;
};

export const collections: Collection[] = [
  {
    slug: "mens",
    title: "Men's Atelier",
    category: "Menswear",
    blurb:
      "Shirts, trousers, ethnic and formal wear curated for every occasion.",
    description: [
      "From the everyday office shirt to the once-a-year wedding sherwani, our men's section is built around versatility and value. Every piece is hand-picked for fit, drape and weave.",
      "Stock spans crisp formals, weekend casuals, traditional kurta sets and full bridal ensembles — sourced from trusted mills across India.",
    ],
    hero: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1564584217132-2271feaeb3c5?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1507680434567-5739c80be1ac?auto=format&fit=crop&w=1200&q=80",
    ],
    highlights: [
      "Formal & casual shirts",
      "Trousers & denims",
      "Kurta-pyjama sets",
      "Wedding sherwanis & jodhpuris",
      "T-shirts & polos",
    ],
    materials: ["Cotton", "Linen", "Silk-blend", "Wool", "Denim"],
  },
  {
    slug: "womens",
    title: "Women's Edit",
    category: "Womenswear",
    blurb: "Tops, kurtis, lingerie and seasonal collections in premium fabric.",
    description: [
      "Our women's edit balances tradition with the season — woven kurtis, contemporary tops, and intimate essentials, all chosen with the comfort of Assam's climate in mind.",
      "Daily wear lines stand alongside festive collections in georgette, silk and cotton, ensuring there's something for every wardrobe rotation.",
    ],
    hero: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1612722432474-b971cdcea546?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&w=1200&q=80",
    ],
    highlights: [
      "Kurtis & kurta sets",
      "Tops & blouses",
      "Lingerie essentials",
      "Festive & ethnic wear",
      "Daily comfort wear",
    ],
    materials: ["Cotton", "Georgette", "Silk", "Rayon", "Chiffon"],
  },
  {
    slug: "kids",
    title: "Kids' Wardrobe",
    category: "Kidswear",
    blurb:
      "Soft, durable and stylish — built for every season and every milestone.",
    description: [
      "Children grow fast, but their clothes shouldn't disappoint. We stock kid-safe dyes, reinforced stitching and forgiving fits — for school, play, and the in-between.",
      "From age 2 to 14, you'll find ethnic festive looks, school-friendly basics and weekend playwear in honest cottons.",
    ],
    hero: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1543854704-783ca52e80fc?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1622290291165-d341f1938345?auto=format&fit=crop&w=1200&q=80",
    ],
    highlights: [
      "Ethnic festive sets",
      "Casual playwear",
      "School-friendly basics",
      "Frocks & dresses",
      "Twin-set co-ords",
    ],
    materials: ["Cotton", "Hosiery", "Soft denim", "Fleece"],
  },
  {
    slug: "baby",
    title: "Baby Essentials",
    category: "Baby",
    blurb:
      "Tender-skin friendly cottons and complete sets for the littlest ones.",
    description: [
      "Tiny humans deserve the gentlest fabrics. Every piece in our baby collection is azo-free, hypoallergenic-grade cotton with soft seams.",
      "From newborn onesies to first-birthday dresses, we curate complete gift-ready sets that families come back for, generation after generation.",
    ],
    hero: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1591147834154-3d11f5b5cf4d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&w=1200&q=80",
    ],
    highlights: [
      "Newborn onesies",
      "Frocks & rompers",
      "Cotton sleep sets",
      "Gift-ready bundles",
      "Soft caps & socks",
    ],
    materials: ["Pure cotton", "Soft hosiery", "Muslin"],
  },
  {
    slug: "winter",
    title: "Winter Collection",
    category: "Outerwear",
    blurb:
      "Coats, jackets and layers — celebrated as Tezpur's best winter range.",
    description: [
      "Assam winters are gentle but unforgiving when the wind comes off the Brahmaputra. Our winter range is built for those layered mornings and warm afternoons.",
      "Quilted jackets, woollen coats, hoodies, sweaters and full thermal sets — sourced fresh every November, restocked through January.",
    ],
    hero: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1517702145080-e4a4d4f9b1d2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1200&q=80",
    ],
    highlights: [
      "Quilted jackets",
      "Wool overcoats",
      "Hoodies & sweatshirts",
      "Knitted sweaters",
      "Thermal innerwear",
    ],
    materials: ["Wool", "Polyfill", "Fleece", "Acrylic blend"],
    badge: "Seasonal Best-seller",
  },
  {
    slug: "uniforms",
    title: "Uniforms & Institutional",
    category: "Bulk Supply",
    blurb:
      "School, corporate and bulk uniform supply with reliable consistency.",
    description: [
      "Schools, hospitals and offices across upper Assam trust us for uniform supply because consistency is non-negotiable. Same colour, same weave, year after year.",
      "We handle measurement drives, custom dyeing and timed bulk delivery — with a dedicated point of contact for every institution.",
    ],
    hero: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1497019051613-b6f76b1b2554?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1200&q=80",
    ],
    highlights: [
      "School uniform sets",
      "Corporate shirts",
      "Hospital scrubs",
      "Custom embroidery",
      "Bulk dispatch",
    ],
    materials: ["Cotton", "Poly-cotton", "Terry cot", "Wool blend"],
    badge: "Bulk orders",
  },
];

export const getCollectionBySlug = (slug: string) =>
  collections.find((c) => c.slug === slug);

export const stats = [
  { value: "40+", label: "Years of trust" },
  { value: "10K+", label: "Happy families" },
  { value: "4.7", label: "Google rating", suffix: "★" },
  { value: "98+", label: "Verified reviews" },
];

export const heritage = {
  eyebrow: "Heritage",
  title: "A house Tezpur grew up with.",
  body: [
    "Since 1985, NK Sethia & Sons has been a name Assam turns to when fabric, fit and value matter together. From a single counter in Jain Market to a full-spectrum clothing house, our story is stitched together by two generations of customers.",
    "Every garment on our shelves is hand-picked for its weave, finish and fit — because in our trade, the fabric speaks first. We balance tradition with the seasons, stocking regional favourites alongside fresh contemporary lines.",
  ],
  image:
    "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1400&q=85",
};

export const marqueeWords = [
  "Mens Atelier",
  "Womens Edit",
  "Kids Wardrobe",
  "Baby Essentials",
  "Winter Collection",
  "Uniforms & Institutional",
];
