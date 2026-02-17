import { useState, useMemo, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronRight, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { products, categories, searchProducts, getFeaturedProducts } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import SearchBar from "@/components/SearchBar";
import BottomNav from "@/components/BottomNav";

const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const carouselRef = useRef<HTMLDivElement>(null);

  const featured = getFeaturedProducts();
  const filteredProducts = useMemo(
    () => (searchQuery ? searchProducts(searchQuery) : products),
    [searchQuery]
  );

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-secondary px-4 pt-3 pb-3 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-6 h-6 text-primary" />
            <h1 className="text-lg font-bold text-secondary-foreground">ShopFlow</h1>
          </div>
        </div>
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
      </div>

      {!searchQuery && (
        <>
          {/* Featured Carousel */}
          <div className="px-4 mt-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-foreground">Featured Deals</h2>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </div>
            <div
              ref={carouselRef}
              className="flex gap-3 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-2"
            >
              {featured.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  onClick={() => navigate(`/product/${product.id}`)}
                  className="flex-shrink-0 w-40 snap-start cursor-pointer"
                >
                  <div className="rounded-lg overflow-hidden bg-card border border-border">
                    <div className="aspect-square overflow-hidden bg-muted">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-2">
                      <p className="text-xs font-medium text-card-foreground line-clamp-1">{product.name}</p>
                      <p className="text-sm font-bold text-primary mt-0.5">${product.price.toFixed(2)}</p>
                      {product.originalPrice && (
                        <p className="text-[10px] text-muted-foreground line-through">
                          ${product.originalPrice.toFixed(2)}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div className="px-4 mt-6">
            <h2 className="text-base font-bold text-foreground mb-3">Shop by Category</h2>
            <div className="grid grid-cols-4 gap-3">
              {categories.map((cat, i) => (
                <motion.button
                  key={cat.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSearchQuery(cat.name)}
                  className="flex flex-col items-center gap-1.5"
                >
                  <div className="w-14 h-14 rounded-xl overflow-hidden border border-border bg-card">
                    <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                  </div>
                  <span className="text-[10px] font-medium text-foreground text-center leading-tight">
                    {cat.name}
                  </span>
                </motion.button>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Products Grid */}
      <div className="px-4 mt-6">
        <h2 className="text-base font-bold text-foreground mb-3">
          {searchQuery ? `Results for "${searchQuery}"` : "Recommended for You"}
        </h2>
        {filteredProducts.length === 0 ? (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-muted-foreground py-12"
          >
            No products found
          </motion.p>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {filteredProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
};

export default HomePage;
