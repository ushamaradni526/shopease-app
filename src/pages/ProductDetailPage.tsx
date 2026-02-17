import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Star, Heart, ShoppingCart, Truck, Shield, RotateCcw } from "lucide-react";
import { getProductById } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";
import { useState } from "react";

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(id || "");
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-muted-foreground">Product not found</p>
      </div>
    );
  }

  const wishlisted = isWishlisted(product.id);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    addToCart(product);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-background pb-24"
    >
      {/* Header */}
      <div className="sticky top-0 z-40 flex items-center justify-between px-4 py-3 bg-card border-b border-border">
        <button onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <h1 className="text-sm font-semibold text-foreground truncate max-w-[200px]">Product Details</h1>
        <button onClick={() => toggleWishlist(product.id)}>
          <Heart className={`w-5 h-5 ${wishlisted ? "fill-destructive text-destructive" : "text-foreground"}`} />
        </button>
      </div>

      {/* Image */}
      <motion.div
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        className="aspect-square bg-card"
      >
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
      </motion.div>

      {/* Info */}
      <div className="px-4 pt-4 space-y-4">
        <div>
          <h2 className="text-lg font-bold text-foreground leading-snug">{product.name}</h2>
          <div className="flex items-center gap-1.5 mt-1.5">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? "fill-star text-star" : "text-muted"}`} />
              ))}
            </div>
            <span className="text-sm text-primary font-medium">{product.rating}</span>
            <span className="text-sm text-muted-foreground">({product.reviewCount.toLocaleString()} reviews)</span>
          </div>
        </div>

        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold text-foreground">${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <>
              <span className="text-base text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</span>
              <span className="text-sm font-semibold text-accent-foreground bg-accent px-2 py-0.5 rounded">-{discount}%</span>
            </>
          )}
        </div>

        {product.prime && (
          <div className="flex items-center gap-1.5">
            <span className="text-sm font-bold text-primary">prime</span>
            <span className="text-xs text-muted-foreground">FREE delivery tomorrow</span>
          </div>
        )}

        <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>

        {/* Features */}
        <div className="grid grid-cols-3 gap-3 py-3 border-t border-border">
          {[
            { icon: Truck, label: "Free Delivery" },
            { icon: Shield, label: "1 Year Warranty" },
            { icon: RotateCcw, label: "30-Day Return" },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <Icon className="w-5 h-5 text-primary" />
              <span className="text-[10px] text-muted-foreground text-center">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-card border-t border-border z-50">
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={handleAddToCart}
          className={`w-full py-3.5 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition-colors ${
            addedToCart
              ? "bg-success text-success-foreground"
              : "bg-primary text-primary-foreground"
          }`}
        >
          <ShoppingCart className="w-4 h-4" />
          {addedToCart ? "Added to Cart ✓" : "Add to Cart"}
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ProductDetailPage;
