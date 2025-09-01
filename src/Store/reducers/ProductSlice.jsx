import { createSlice } from "@reduxjs/toolkit";

// 🛍 Some friendly seeded defaults
const defaultProducts = [
  {
    id: "1",
    title: "CeraVe Hydrating Facial Cleanser",
    price: 14.99,
    description:
      "A gentle, non-foaming cleanser with hyaluronic acid and ceramides to restore the skin barrier while keeping skin hydrated.",
    category: "skincare",
    image:
      "https://www.cerave.hk/en-hk/-/media/Project/Loreal/BrandSites/CeraVe/Master/CeraveAPAC/Hong-Kong/Shared/packshots/hydrating-cleanser-new.png?h=559&la=en-HK&w=447&hash=26586C4FF5A640F882D762E0C6E25B126537BBC6",
    rating: 4.7,
  },
  {
    id: "2",
    title: "Neutrogena Hydro Boost Water Gel",
    price: 18.49,
    description:
      "An oil-free moisturizer with hyaluronic acid that delivers long-lasting hydration and absorbs quickly for smooth, supple skin.",
    category: "skincare",
    image:
      "https://beautybaskets.in/wp-content/uploads/2021/03/Neutrogena-Hydro-Boost-Water-Gel-With-Hyaluronic-Acid-For-Dry-Skin-50-G.jpg",
    rating: 4.6,
  },
  {
    id: "3",
    title: "The Ordinary Niacinamide 10% + Zinc 1%",
    price: 9.8,
    description:
      "A high-strength serum that visibly reduces the appearance of blemishes, improves skin texture, and helps balance sebum activity.",
    category: "skincare",
    image:
      "https://photos-us.bazaarvoice.com/photo/2/cGhvdG86ZGVjaWVt/cf209c95-276a-5456-b811-6dadb34b44dc",
    rating: 4.5,
  },
  {
    id: "4",
    title: "La Roche-Posay Anthelios Melt-in Milk Sunscreen SPF 60",
    price: 35.99,
    description:
      "A lightweight, broad-spectrum sunscreen with advanced UVA/UVB protection, formulated for all skin types including sensitive.",
    category: "skincare",
    image: "https://m.media-amazon.com/images/I/61qA+KLguKL.jpg",
    rating: 4.8,
  },
  {
    id: "5",
    title: "Paula’s Choice 2% BHA Liquid Exfoliant",
    price: 34,
    description:
      "A leave-on exfoliant with salicylic acid that helps unclog pores, smooth wrinkles, and even out skin tone for radiant, clear skin.",
    category: "skincare",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS47PaZTtRxmnSIuAGTeh4fw1293XU-QjFIwQ&s",
    rating: 4.9,
  },
  {
    id: "6",
    title: "COSRX Advanced Snail 96 Mucin Power Essence",
    price: 23.99,
    description:
      "A lightweight essence enriched with 96% snail secretion filtrate to hydrate, repair, and revitalize dehydrated skin.",
    category: "skincare",
    image:
      "https://m.media-amazon.com/images/I/416kUGx2rQL._UF1000,1000_QL80_.jpg",
    rating: 4.7,
  },
  {
    id: "7",
    title: "Eucerin Q10 Anti-Wrinkle Face Cream",
    price: 13.49,
    description:
      "A fragrance-free moisturizer formulated with coenzyme Q10, antioxidants, and vitamin E to reduce the look of fine lines.",
    category: "skincare",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwVK4P2UvPy4lCO7Yl_hnyj9dFE3PREV57tQ&s",
    rating: 4.5,
  },
  {
    id: "8",
    title: "Bioderma Sensibio H2O Micellar Water",
    price: 16.99,
    description:
      "A cult-favorite cleansing and makeup-removing micellar water, gentle enough for sensitive skin.",
    category: "skincare",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSV3hAoyKQyBIPAilbY0YsJ-FTTncNNyXg4XA&s",
    rating: 4.8,
  },
  {
    id: "9",
    title: "Kiehl's Ultra Facial Cream",
    price: 32.0,
    description:
      "A rich, non-greasy face cream that provides 24-hour hydration with glacial glycoprotein and squalane.",
    category: "skincare",
    image:
      "https://m.media-amazon.com/images/I/71ovQ3uyPsL._UF350,350_QL80_.jpg",
    rating: 4.7,
  },
  {
    id: "10",
    title: "Fresh Rose Deep Hydration Facial Toner",
    price: 46.0,
    description:
      "An alcohol-free toner infused with real rose petals that helps soften, refine pores, and deliver lasting hydration.",
    category: "skincare",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjO5ebYpEhOIN6O9oDQg96LsUo6hiWlvFFKQ&s",
    rating: 4.6,
  },
  {
    id: "11",
    title: "Clinique Dramatically Different Moisturizing Gel",
    price: 29.5,
    description:
      "A lightweight, oil-free gel moisturizer that strengthens skin’s barrier and delivers refreshing hydration.",
    category: "skincare",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVRSQDle4DYzStN4GpkIivF5HiCVnULFkhdw&s",
    rating: 4.7,
  },
  {
    id: "12",
    title: "Youth To The People Superfood Cleanser",
    price: 36.0,
    description:
      "A powerful yet gentle daily face wash with kale, spinach, and green tea that supports pH balance and removes impurities.",
    category: "skincare",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiMhe9mhul4ahuc8tR3SwyMx9KEghFZBkUSQ&s",
    rating: 4.6,
  },
  {
    id: "13",
    title: "Laneige Lip Sleeping Mask (Berry)",
    price: 24.0,
    description:
      "A nourishing overnight lip mask enriched with berry mix complex and vitamin C to soften and hydrate lips.",
    category: "skincare",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScQGpNLfUlhJklRXAX3Lx-iNtWXxitq0ostQ&s",
    rating: 4.9,
  },
  {
    id: "14",
    title: "Origins Clear Improvement Active Charcoal Mask",
    price: 28.0,
    description:
      "A detoxifying face mask with bamboo charcoal and white clay to unclog pores and clear impurities.",
    category: "skincare",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHwViA5tzfzc4DpubPggEQhV3xpz4Z_RsurA&s",
    rating: 4.5,
  },
  {
    id: "15",
    title: "Sunday Riley Good Genes All-In-One Lactic Acid Treatment",
    price: 85.0,
    description:
      "A cult-favorite exfoliating serum with lactic acid that clarifies skin, reduces dark spots, and boosts radiance.",
    category: "skincare",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjIZ15U9vLn24xE3oVUQe6RJGNoad9azkKDg&s",
    rating: 4.8,
  },
];

const initialState = {
  products: [...defaultProducts], // ✅ always start stocked
};

const ProductSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    loadproduct: (state, action) => {
      state.products = action.payload;
    },
    loadlazyproduct: (state, action) => {
      // avoid duplicate IDs from backend vs defaults
      const newItems = action.payload.filter(
        (p) => !state.products.some((existing) => existing.id === p.id)
      );
      state.products = [...state.products, ...newItems];
    },
    resetproducts: (state) => {
      // handy if you want to reset back to defaults
      state.products = [...defaultProducts];
    },
  },
});

export default ProductSlice.reducer;
export const { loadproduct, loadlazyproduct, resetproducts } =
  ProductSlice.actions;
