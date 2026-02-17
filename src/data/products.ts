export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  rating: number;
  reviewCount: number;
  category: string;
  inStock: boolean;
  prime?: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  image: string;
}

export const categories: Category[] = [
  { id: "electronics", name: "Electronics", icon: "📱", image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=200&h=200&fit=crop" },
  { id: "fashion", name: "Fashion", icon: "👕", image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=200&h=200&fit=crop" },
  { id: "home", name: "Home & Kitchen", icon: "🏠", image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=200&h=200&fit=crop" },
  { id: "books", name: "Books", icon: "📚", image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=200&h=200&fit=crop" },
  { id: "sports", name: "Sports", icon: "⚽", image: "https://images.unsplash.com/photo-1461896836934-bd45ba9f0e7b?w=200&h=200&fit=crop" },
  { id: "beauty", name: "Beauty", icon: "💄", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=200&h=200&fit=crop" },
  { id: "toys", name: "Toys & Games", icon: "🧸", image: "https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=200&h=200&fit=crop" },
  { id: "grocery", name: "Grocery", icon: "🛒", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=200&h=200&fit=crop" },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Apple AirPods Pro (2nd Generation)",
    price: 189.99,
    originalPrice: 249.99,
    description: "Active Noise Cancellation, Adaptive Transparency, Personalized Spatial Audio with dynamic head tracking. Up to 6 hours of listening time with ANC enabled.",
    image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=400&h=400&fit=crop",
    rating: 4.7,
    reviewCount: 128453,
    category: "electronics",
    inStock: true,
    prime: true,
  },
  {
    id: "2",
    name: "Samsung Galaxy S24 Ultra 256GB",
    price: 1099.99,
    originalPrice: 1299.99,
    description: "Galaxy AI is here. Search like never before, Icons effortlessly with a simple gesture. Titanium frame with a 6.8-inch Dynamic AMOLED 2X display.",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=400&fit=crop",
    rating: 4.5,
    reviewCount: 34521,
    category: "electronics",
    inStock: true,
    prime: true,
  },
  {
    id: "3",
    name: "Nike Air Max 270 Running Shoes",
    price: 129.99,
    originalPrice: 159.99,
    description: "The Nike Air Max 270 delivers visible cushioning under every step. Updated for a modern lifestyle, it nods to the original 1991 Air Max 180.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    rating: 4.4,
    reviewCount: 18920,
    category: "fashion",
    inStock: true,
    prime: true,
  },
  {
    id: "4",
    name: "Instant Pot Duo 7-in-1 Electric Pressure Cooker",
    price: 79.99,
    originalPrice: 99.99,
    description: "7-in-1 functionality: pressure cooker, slow cooker, rice cooker, steamer, sauté, yogurt maker, and warmer. 6 quart capacity.",
    image: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&h=400&fit=crop",
    rating: 4.7,
    reviewCount: 215430,
    category: "home",
    inStock: true,
    prime: true,
  },
  {
    id: "5",
    name: "Atomic Habits by James Clear",
    price: 11.98,
    originalPrice: 16.99,
    description: "No matter your goals, Atomic Habits offers a proven framework for improving every day. James Clear reveals practical strategies to form good habits.",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop",
    rating: 4.8,
    reviewCount: 342100,
    category: "books",
    inStock: true,
    prime: true,
  },
  {
    id: "6",
    name: "Levi's Men's 501 Original Fit Jeans",
    price: 49.99,
    originalPrice: 69.50,
    description: "The original jean. The iconic straight fit with a button fly. Sits at the waist. Regular fit through thigh. Straight leg.",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop",
    rating: 4.3,
    reviewCount: 89200,
    category: "fashion",
    inStock: true,
  },
  {
    id: "7",
    name: "Sony WH-1000XM5 Wireless Headphones",
    price: 278.00,
    originalPrice: 399.99,
    description: "Industry-leading noise cancellation optimized with Auto NC Optimizer and 8 microphones. Crystal clear hands-free calling with 4 beamforming mics.",
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=400&fit=crop",
    rating: 4.6,
    reviewCount: 45230,
    category: "electronics",
    inStock: true,
    prime: true,
  },
  {
    id: "8",
    name: "Yoga Mat Premium Non-Slip Exercise Mat",
    price: 29.99,
    originalPrice: 39.99,
    description: "Extra thick yoga mat with carrying strap. Non-slip textured surface. Perfect for yoga, pilates, and floor exercises.",
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop",
    rating: 4.5,
    reviewCount: 12340,
    category: "sports",
    inStock: true,
  },
  {
    id: "9",
    name: "CeraVe Moisturizing Cream",
    price: 16.99,
    originalPrice: 19.99,
    description: "Developed with dermatologists. Contains 3 essential ceramides. MVE technology for 24-hour hydration. Fragrance-free and non-comedogenic.",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=400&fit=crop",
    rating: 4.7,
    reviewCount: 178900,
    category: "beauty",
    inStock: true,
    prime: true,
  },
  {
    id: "10",
    name: "LEGO Classic Creative Brick Box",
    price: 34.99,
    originalPrice: 44.99,
    description: "790 pieces in 33 different colors. Includes ideas to get started. Compatible with all LEGO construction sets. Ages 4+.",
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d7dd0?w=400&h=400&fit=crop",
    rating: 4.8,
    reviewCount: 67800,
    category: "toys",
    inStock: true,
    prime: true,
  },
  {
    id: "11",
    name: "Kindle Paperwhite (16 GB)",
    price: 139.99,
    originalPrice: 149.99,
    description: "The thinnest, lightest Kindle Paperwhite yet. 6.8-inch display with adjustable warm light. Up to 10 weeks of battery life.",
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=400&h=400&fit=crop",
    rating: 4.6,
    reviewCount: 98340,
    category: "electronics",
    inStock: true,
    prime: true,
  },
  {
    id: "12",
    name: "Organic Green Tea Bags - 100 Count",
    price: 12.99,
    originalPrice: 18.99,
    description: "Premium organic green tea. USDA certified organic. 100 individually wrapped tea bags. Rich in antioxidants.",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=400&fit=crop",
    rating: 4.4,
    reviewCount: 23450,
    category: "grocery",
    inStock: true,
  },
];

export const getProductsByCategory = (categoryId: string) =>
  products.filter((p) => p.category === categoryId);

export const searchProducts = (query: string) => {
  const lower = query.toLowerCase();
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(lower) ||
      p.description.toLowerCase().includes(lower) ||
      p.category.toLowerCase().includes(lower)
  );
};

export const getFeaturedProducts = () => products.filter((p) => p.prime);

export const getProductById = (id: string) => products.find((p) => p.id === id);
