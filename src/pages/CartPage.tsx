import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import BottomNav from "@/components/BottomNav";

const CartPage = () => {
  const { items, removeFromCart, updateQuantity, totalPrice, totalItems, clearCart } = useCart();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="sticky top-0 z-40 flex items-center gap-3 px-4 py-3 bg-card border-b border-border">
        <button onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <h1 className="text-base font-bold text-foreground">Cart ({totalItems})</h1>
      </div>

      {items.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center pt-24 px-6"
        >
          <ShoppingBag className="w-16 h-16 text-muted-foreground mb-4" />
          <p className="text-lg font-semibold text-foreground">Your cart is empty</p>
          <p className="text-sm text-muted-foreground mt-1 mb-6">Add items to get started</p>
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate("/")}
            className="px-8 py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm"
          >
            Shop Now
          </motion.button>
        </motion.div>
      ) : (
        <div className="px-4 pt-4 space-y-3">
          <AnimatePresence>
            {items.map((item) => (
              <motion.div
                key={item.product.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100, height: 0 }}
                className="flex gap-3 p-3 bg-card rounded-lg border border-border"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-20 h-20 rounded-md object-cover cursor-pointer"
                  onClick={() => navigate(`/product/${item.product.id}`)}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-card-foreground line-clamp-2">{item.product.name}</p>
                  <p className="text-base font-bold text-card-foreground mt-1">${item.product.price.toFixed(2)}</p>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-2 border border-border rounded-lg">
                      <motion.button
                        whileTap={{ scale: 0.85 }}
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="p-1.5"
                      >
                        <Minus className="w-3.5 h-3.5 text-foreground" />
                      </motion.button>
                      <span className="text-sm font-semibold text-foreground w-6 text-center">{item.quantity}</span>
                      <motion.button
                        whileTap={{ scale: 0.85 }}
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="p-1.5"
                      >
                        <Plus className="w-3.5 h-3.5 text-foreground" />
                      </motion.button>
                    </div>
                    <motion.button
                      whileTap={{ scale: 0.85 }}
                      onClick={() => removeFromCart(item.product.id)}
                    >
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Order Summary */}
          <div className="bg-card rounded-lg border border-border p-4 space-y-2 mt-4">
            <h3 className="text-sm font-bold text-card-foreground">Order Summary</h3>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal ({totalItems} items)</span>
              <span className="text-card-foreground font-medium">${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Delivery</span>
              <span className="text-success font-medium">FREE</span>
            </div>
            <div className="border-t border-border pt-2 flex justify-between">
              <span className="font-bold text-card-foreground">Total</span>
              <span className="font-bold text-lg text-card-foreground">${totalPrice.toFixed(2)}</span>
            </div>
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate("/checkout")}
              className="w-full py-3 mt-2 rounded-lg bg-primary text-primary-foreground font-semibold text-sm"
            >
              Proceed to Checkout
            </motion.button>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
};

export default CartPage;
