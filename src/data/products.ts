import { Product } from "@/types";

export const products: Product[] = [
  {
    id: "1",
    name: "Urban Shadow Hoodie",
    price: 2490,
    originalPrice: 2990,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1509942774463-acf339cf87d5?w=600&h=800&fit=crop"
    ],
    category: "Hoodies",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Charcoal", hex: "#333333" },
      { name: "Sand", hex: "#C4B7A6" },
      { name: "Navy", hex: "#1E3A5F" }
    ],
    description: "Premium heavyweight cotton hoodie with a relaxed fit. Features a double-layered hood, ribbed cuffs, and kangaroo pocket. Perfect for layering or wearing solo.",
    featured: true,
    bestSeller: true,
    newArrival: false
  },
  {
    id: "2",
    name: "Essential Crew Tee",
    price: 1290,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&h=800&fit=crop"
    ],
    category: "T-Shirts",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "White", hex: "#FFFFFF" },
      { name: "Black", hex: "#000000" },
      { name: "Gray", hex: "#808080" }
    ],
    description: "Our signature everyday tee. Made from 100% organic cotton with a classic fit. The perfect foundation for any outfit.",
    featured: true,
    bestSeller: true,
    newArrival: false
  },
  {
    id: "3",
    name: "Street Tech Cargo Pants",
    price: 3490,
    originalPrice: 3990,
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&h=800&fit=crop"
    ],
    category: "Pants",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Black", hex: "#000000" },
      { name: "Olive", hex: "#556B2F" },
      { name: "Khaki", hex: "#C3B091" }
    ],
    description: "Technical cargo pants with multiple utility pockets. Features water-resistant fabric, adjustable waist, and tapered leg for a modern silhouette.",
    featured: true,
    bestSeller: false,
    newArrival: true
  },
  {
    id: "4",
    name: "Oversized Graphic Tee",
    price: 1590,
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=800&fit=crop"
    ],
    category: "T-Shirts",
    sizes: ["M", "L", "XL", "XXL"],
    colors: [
      { name: "Vintage White", hex: "#F5F5DC" },
      { name: "Washed Black", hex: "#2C2C2C" }
    ],
    description: "Statement oversized tee with exclusive Antigravity graphic print. Heavyweight cotton with dropped shoulders.",
    featured: false,
    bestSeller: true,
    newArrival: false
  },
  {
    id: "5",
    name: "Minimal Zip Hoodie",
    price: 2790,
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&h=800&fit=crop"
    ],
    category: "Hoodies",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Cream", hex: "#FFFDD0" },
      { name: "Charcoal", hex: "#36454F" }
    ],
    description: "Clean-lined zip-up hoodie with minimal branding. Features brushed fleece interior and metal hardware.",
    featured: false,
    bestSeller: false,
    newArrival: true
  },
  {
    id: "6",
    name: "Classic Joggers",
    price: 2290,
    image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600&h=800&fit=crop"
    ],
    category: "Pants",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Black", hex: "#000000" },
      { name: "Heather Gray", hex: "#9C9C9C" },
      { name: "Navy", hex: "#000080" }
    ],
    description: "Comfortable joggers with tapered fit. Features elastic waistband with drawstring, side pockets, and ribbed cuffs.",
    featured: false,
    bestSeller: true,
    newArrival: false
  },
  {
    id: "7",
    name: "Premium Polo",
    price: 1790,
    image: "https://images.unsplash.com/photo-1625910513413-5fc45d50e2e7?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1625910513413-5fc45d50e2e7?w=600&h=800&fit=crop"
    ],
    category: "T-Shirts",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "White", hex: "#FFFFFF" },
      { name: "Black", hex: "#000000" },
      { name: "Forest", hex: "#228B22" }
    ],
    description: "Elevated polo shirt in premium pique cotton. Classic fit with subtle embroidered logo.",
    featured: false,
    bestSeller: false,
    newArrival: true
  },
  {
    id: "8",
    name: "Vintage Wash Denim Jacket",
    price: 4290,
    originalPrice: 4990,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=800&fit=crop"
    ],
    category: "Jackets",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Light Wash", hex: "#A8C8DC" },
      { name: "Dark Indigo", hex: "#1A237E" }
    ],
    description: "Classic denim jacket with vintage wash treatment. Features brass button closure and adjustable waist tabs.",
    featured: true,
    bestSeller: false,
    newArrival: false
  },
  {
    id: "9",
    name: "Relaxed Fit Shorts",
    price: 1690,
    image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600&h=800&fit=crop"
    ],
    category: "Shorts",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Beige", hex: "#F5F5DC" },
      { name: "Black", hex: "#000000" },
      { name: "Navy", hex: "#000080" }
    ],
    description: "Comfortable shorts with relaxed fit and 7-inch inseam. Perfect for warm weather.",
    featured: false,
    bestSeller: false,
    newArrival: true
  },
  {
    id: "10",
    name: "Athletic Tank Top",
    price: 990,
    image: "https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=600&h=800&fit=crop"
    ],
    category: "T-Shirts",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "White", hex: "#FFFFFF" },
      { name: "Black", hex: "#000000" },
      { name: "Gray", hex: "#808080" }
    ],
    description: "Breathable athletic tank in moisture-wicking fabric. Ideal for workouts or casual layering.",
    featured: false,
    bestSeller: false,
    newArrival: false
  },
  {
    id: "11",
    name: "Windbreaker Jacket",
    price: 3290,
    image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=600&h=800&fit=crop"
    ],
    category: "Jackets",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Black", hex: "#000000" },
      { name: "Stone", hex: "#9E9E9E" }
    ],
    description: "Lightweight windbreaker with packable design. Features zip front, adjustable hood, and reflective details.",
    featured: false,
    bestSeller: true,
    newArrival: false
  },
  {
    id: "12",
    name: "Heritage Sweatshirt",
    price: 2190,
    image: "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?w=600&h=800&fit=crop"
    ],
    category: "Hoodies",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Oatmeal", hex: "#F5F5DC" },
      { name: "Burgundy", hex: "#800020" },
      { name: "Forest Green", hex: "#228B22" }
    ],
    description: "Classic crewneck sweatshirt with vintage-inspired construction. Heavyweight fleece with ribbed trim.",
    featured: false,
    bestSeller: false,
    newArrival: true
  }
];

export const categories = [
  { id: "all", name: "All Products", count: products.length },
  { id: "hoodies", name: "Hoodies", count: products.filter(p => p.category === "Hoodies").length },
  { id: "t-shirts", name: "T-Shirts", count: products.filter(p => p.category === "T-Shirts").length },
  { id: "pants", name: "Pants", count: products.filter(p => p.category === "Pants").length },
  { id: "jackets", name: "Jackets", count: products.filter(p => p.category === "Jackets").length },
  { id: "shorts", name: "Shorts", count: products.filter(p => p.category === "Shorts").length },
];

export const getProductById = (id: string): Product | undefined => {
  return products.find(p => p.id === id);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter(p => p.featured);
};

export const getBestSellers = (): Product[] => {
  return products.filter(p => p.bestSeller);
};

export const getNewArrivals = (): Product[] => {
  return products.filter(p => p.newArrival);
};

export const getProductsByCategory = (category: string): Product[] => {
  if (category === "all") return products;
  return products.filter(p => p.category.toLowerCase() === category.toLowerCase());
};
