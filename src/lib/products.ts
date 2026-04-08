export interface Product {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  comparePrice: number;
  images: string[];
  category: string;
  tags: string[];
  sku: string;
  badge?: string;
  rating: number;
  reviews: number;
  ingredients: string[];
  benefits: string[];
  inStock: boolean;
  variants?: { name: string; options: string[] }[];
}

export interface Collection {
  id: string;
  slug: string;
  name: string;
  description: string;
  productIds: string[];
}

export const products: Product[] = [
  {
    id: "1",
    slug: "vitamin-c-brightening-serum",
    name: "Vitamin C Brightening Serum",
    shortDescription: "15% Vitamin C complex for radiant, even-toned skin.",
    description: "Our most-loved formula. A potent 15% L-Ascorbic Acid complex enriched with Hyaluronic Acid and Ferulic Acid. Visibly brightens dark spots, evens skin tone, and forms a powerful antioxidant shield against environmental stressors. Clinically proven to improve radiance by 82% in 4 weeks.",
    price: 68, comparePrice: 89,
    images: ["https://images.pexels.com/photos/3762871/pexels-photo-3762871.jpeg?auto=compress&cs=tinysrgb&w=800", "https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=800"],
    category: "Serums & Treatments", tags: ["bestseller", "serum", "vitamin-c", "brightening"],
    sku: "LME-SRM-001", badge: "Best Seller", rating: 4.9, reviews: 2847,
    ingredients: ["L-Ascorbic Acid 15%", "Hyaluronic Acid", "Ferulic Acid", "Vitamin E", "Niacinamide"],
    benefits: ["Brightens skin tone", "Reduces dark spots", "Antioxidant protection", "Firms and tightens"],
    inStock: true, variants: [{ name: "Size", options: ["30ml", "50ml"] }]
  },
  {
    id: "2",
    slug: "hydrating-hyaluronic-moisture-cream",
    name: "Hydrating Moisture Cream",
    shortDescription: "72-hour tri-molecular hydration for all skin types.",
    description: "Three molecular weights of hyaluronic acid penetrate every layer of the skin to deliver profound, lasting hydration. This gel-cream formula absorbs instantly, leaving skin plump, smooth, and dewy — never greasy.",
    price: 72, comparePrice: 95,
    images: ["https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=800", "https://images.pexels.com/photos/3762804/pexels-photo-3762804.jpeg?auto=compress&cs=tinysrgb&w=800"],
    category: "Moisturizers", tags: ["moisturizer", "hydration", "all-skin-types"],
    sku: "LME-MST-001", badge: "Best Seller", rating: 4.8, reviews: 1923,
    ingredients: ["Hyaluronic Acid (3 weights)", "Ceramides", "Peptide Complex", "Aloe Vera", "Glycerin"],
    benefits: ["72-hour hydration", "Plumps fine lines", "Strengthens skin barrier", "Lightweight feel"],
    inStock: true
  },
  {
    id: "3",
    slug: "retinol-renewal-night-cream",
    name: "Retinol Renewal Night Cream",
    shortDescription: "Encapsulated 0.3% retinol for overnight transformation.",
    description: "Science-powered overnight repair. Encapsulated retinol releases slowly minimizing irritation while maximizing renewal. Paired with Niacinamide and a Peptide Complex.",
    price: 85, comparePrice: 110,
    images: ["https://images.pexels.com/photos/3762881/pexels-photo-3762881.jpeg?auto=compress&cs=tinysrgb&w=800", "https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=800"],
    category: "Serums & Treatments", tags: ["night-cream", "anti-aging", "retinol"],
    sku: "LME-NGT-001", rating: 4.7, reviews: 1456,
    ingredients: ["Encapsulated Retinol 0.3%", "Niacinamide 5%", "Peptide Complex", "Shea Butter", "Squalane"],
    benefits: ["Reduces wrinkles", "Resurfaces texture", "Minimizes pores", "Overnight repair"],
    inStock: true, variants: [{ name: "Strength", options: ["Starter (0.1%)", "Regular (0.3%)", "Advanced (0.5%)"] }]
  },
  {
    id: "4",
    slug: "gentle-foaming-cleanser",
    name: "Gentle Foaming Cleanser",
    shortDescription: "pH-balanced amino acid cleanser, fragrance-free.",
    description: "A pH-balanced 5.5 amino acid-based cleanser that melts away makeup, sunscreen, and impurities without disrupting the skin's natural moisture barrier.",
    price: 38, comparePrice: 48,
    images: ["https://images.pexels.com/photos/3762875/pexels-photo-3762875.jpeg?auto=compress&cs=tinysrgb&w=800", "https://images.pexels.com/photos/3685523/pexels-photo-3685523.jpeg?auto=compress&cs=tinysrgb&w=800"],
    category: "Cleansers", tags: ["cleanser", "gentle", "fragrance-free", "daily-essentials"],
    sku: "LME-CLN-001", rating: 4.8, reviews: 3102,
    ingredients: ["Amino Acid Surfactants", "Panthenol (B5)", "Glycerin", "Aloe Vera", "Green Tea Extract"],
    benefits: ["Gentle cleansing", "Preserves moisture barrier", "Removes makeup", "pH balanced"],
    inStock: true
  },
  {
    id: "5",
    slug: "daily-spf50-sunscreen",
    name: "Daily SPF 50+ Fluid Sunscreen",
    shortDescription: "Invisible broad-spectrum SPF50+. Zero white cast.",
    description: "The last SPF you'll ever need. Ultra-lightweight fluid formula with 100% mineral + chemical hybrid filters.",
    price: 52, comparePrice: 68,
    images: ["https://images.pexels.com/photos/3762402/pexels-photo-3762402.jpeg?auto=compress&cs=tinysrgb&w=800", "https://images.pexels.com/photos/3762408/pexels-photo-3762408.jpeg?auto=compress&cs=tinysrgb&w=800"],
    category: "Daily Essentials", tags: ["spf", "sunscreen", "daily-essentials", "new"],
    sku: "LME-SPF-001", badge: "New", rating: 4.9, reviews: 876,
    ingredients: ["Zinc Oxide 8%", "Octinoxate", "Niacinamide 4%", "Vitamin E", "Hyaluronic Acid"],
    benefits: ["SPF50+ protection", "No white cast", "Makeup-friendly", "Antioxidant shield"],
    inStock: true
  },
  {
    id: "6",
    slug: "brightening-eye-elixir",
    name: "Brightening Eye Elixir",
    shortDescription: "Caffeine + Vitamin K for dark circles & puffiness.",
    description: "Targeted treatment for the delicate eye zone. A potent blend of Caffeine (to depuff), Vitamin K (to reduce dark circles), and Tripeptide-5 (to firm and lift).",
    price: 62, comparePrice: 79,
    images: ["https://images.pexels.com/photos/3762885/pexels-photo-3762885.jpeg?auto=compress&cs=tinysrgb&w=800", "https://images.pexels.com/photos/3685538/pexels-photo-3685538.jpeg?auto=compress&cs=tinysrgb&w=800"],
    category: "Eye Care", tags: ["eye-cream", "anti-aging", "brightening"],
    sku: "LME-EYE-001", rating: 4.6, reviews: 1234,
    ingredients: ["Caffeine 2%", "Vitamin K", "Tripeptide-5", "Hyaluronic Acid", "Arnica Extract"],
    benefits: ["Reduces dark circles", "Depuffs eye area", "Firms & lifts", "Hydrates"],
    inStock: true
  },
  {
    id: "7",
    slug: "aha-bha-renewal-exfoliant",
    name: "AHA/BHA Renewal Exfoliant",
    shortDescription: "Dual-acid weekly exfoliant. Resurface & unclog pores.",
    description: "A clinical-grade weekly exfoliant that delivers results without aggression. 10% Glycolic Acid (AHA) resurfaces and brightens.",
    price: 58, comparePrice: 74,
    images: ["https://images.pexels.com/photos/3762424/pexels-photo-3762424.jpeg?auto=compress&cs=tinysrgb&w=800", "https://images.pexels.com/photos/3762881/pexels-photo-3762881.jpeg?auto=compress&cs=tinysrgb&w=800"],
    category: "Serums & Treatments", tags: ["exfoliant", "aha", "bha", "weekly-treatment"],
    sku: "LME-EXF-001", rating: 4.7, reviews: 2134,
    ingredients: ["Glycolic Acid 10%", "Salicylic Acid 2%", "Lactobionic Acid", "Aloe Vera", "Centella Asiatica"],
    benefits: ["Resurfaces texture", "Unclogs pores", "Brightens complexion", "Reduces blemishes"],
    inStock: true, variants: [{ name: "Type", options: ["Normal/Oily", "Dry/Sensitive"] }]
  },
  {
    id: "8",
    slug: "rose-water-balancing-mist",
    name: "Rose Water Balancing Mist",
    shortDescription: "Rosewater + aloe + niacinamide. Refresh anytime.",
    description: "A multi-tasking facial mist for every moment of your day. Fresh Bulgarian Rose Water calms and hydrates.",
    price: 32, comparePrice: 42,
    images: ["https://images.pexels.com/photos/3762877/pexels-photo-3762877.jpeg?auto=compress&cs=tinysrgb&w=800", "https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=800"],
    category: "Daily Essentials", tags: ["mist", "toner", "all-skin-types", "new"],
    sku: "LME-MST-002", badge: "New", rating: 4.8, reviews: 654,
    ingredients: ["Bulgarian Rose Water", "Aloe Vera", "Niacinamide 3%", "Glycerin", "Panthenol"],
    benefits: ["Instant refresh", "Sets makeup", "Balances pH", "Soothes redness"],
    inStock: true
  }
];

export const collections: Collection[] = [
  {
    id: "best-sellers", slug: "best-sellers", name: "Best Sellers",
    description: "Our most-loved formulas — tried, tested, and trusted by thousands.", productIds: ["1", "2", "3", "4"],
  },
  {
    id: "new-arrivals", slug: "new-arrivals", name: "New Arrivals",
    description: "The latest additions to the LUMÉ SKIN collection.", productIds: ["5", "8"],
  },
  {
    id: "serums-treatments", slug: "serums-treatments", name: "Serums & Treatments",
    description: "Targeted solutions for every skin concern.", productIds: ["1", "3", "7"],
  },
  {
    id: "daily-essentials", slug: "daily-essentials", name: "Daily Essentials",
    description: "The non-negotiables. Cleanse, protect, refresh.", productIds: ["4", "5", "8"],
  },
  {
    id: "eye-care", slug: "eye-care", name: "Eye Care",
    description: "Precision care for the most delicate skin.", productIds: ["6"],
  },
];

export function getProductBySlug(slug: string): Product | undefined { return products.find((p) => p.slug === slug); }
export function getCollectionBySlug(slug: string): Collection | undefined { return collections.find((c) => c.slug === slug); }
export function getProductsByIds(ids: string[]): Product[] { return products.filter((p) => ids.includes(p.id)); }
