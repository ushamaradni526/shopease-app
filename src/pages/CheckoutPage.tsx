import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, MapPin, Plus, CreditCard, Smartphone, Banknote, Check, Loader2, X, CheckCircle2, XCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { useOrders, type Address, type PaymentMethod } from "@/contexts/OrderContext";

type Step = "address" | "payment" | "review";

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { items, totalPrice, totalItems, clearCart } = useCart();
  const { addresses, addAddress, placeOrder } = useOrders();

  const [step, setStep] = useState<Step>("address");
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(addresses[0] || null);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentResult, setPaymentResult] = useState<"success" | "failure" | null>(null);
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [newAddr, setNewAddr] = useState({ label: "", name: "", phone: "", street: "", city: "", state: "", zip: "" });

  const tax = Math.round(totalPrice * 0.08 * 100) / 100;
  const deliveryFee = totalPrice > 50 ? 0 : 4.99;
  const grandTotal = Math.round((totalPrice + tax + deliveryFee) * 100) / 100;

  const handleAddAddress = () => {
    if (!newAddr.name || !newAddr.street || !newAddr.city) return;
    const addr = addAddress(newAddr);
    setSelectedAddress(addr);
    setShowAddAddress(false);
    setNewAddr({ label: "", name: "", phone: "", street: "", city: "", state: "", zip: "" });
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddress) return;
    setIsProcessing(true);
    try {
      const order = await placeOrder(items, selectedAddress, paymentMethod);
      setPaymentResult("success");
      clearCart();
      setTimeout(() => navigate(`/order/${order.id}`), 2000);
    } catch {
      setPaymentResult("failure");
    } finally {
      setIsProcessing(false);
    }
  };

  const stepIndex = step === "address" ? 0 : step === "payment" ? 1 : 2;

  if (items.length === 0 && !paymentResult) {
    navigate("/cart");
    return null;
  }

  return (
    <div className="min-h-screen bg-background pb-6">
      {/* Header */}
      <div className="sticky top-0 z-40 flex items-center gap-3 px-4 py-3 bg-card border-b border-border">
        <button onClick={() => (step === "address" ? navigate(-1) : setStep(step === "review" ? "payment" : "address"))}>
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <h1 className="text-base font-bold text-foreground">Checkout</h1>
      </div>

      {/* Progress */}
      <div className="flex items-center justify-center gap-2 px-6 py-4">
        {["Address", "Payment", "Review"].map((label, i) => (
          <div key={label} className="flex items-center gap-2">
            <motion.div
              animate={{ scale: i === stepIndex ? 1.1 : 1 }}
              className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                i <= stepIndex ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              }`}
            >
              {i < stepIndex ? <Check className="w-3.5 h-3.5" /> : i + 1}
            </motion.div>
            <span className={`text-xs font-medium ${i <= stepIndex ? "text-foreground" : "text-muted-foreground"}`}>{label}</span>
            {i < 2 && <div className={`w-8 h-0.5 ${i < stepIndex ? "bg-primary" : "bg-muted"}`} />}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* ADDRESS STEP */}
        {step === "address" && (
          <motion.div key="address" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="px-4 space-y-3">
            <h2 className="text-sm font-bold text-foreground">Select Delivery Address</h2>
            {addresses.map((addr) => (
              <motion.button
                key={addr.id}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedAddress(addr)}
                className={`w-full text-left p-4 rounded-lg border-2 transition-colors ${
                  selectedAddress?.id === addr.id ? "border-primary bg-accent" : "border-border bg-card"
                }`}
              >
                <div className="flex items-start gap-3">
                  <MapPin className={`w-4 h-4 mt-0.5 ${selectedAddress?.id === addr.id ? "text-primary" : "text-muted-foreground"}`} />
                  <div>
                    <p className="text-sm font-semibold text-card-foreground">{addr.label} — {addr.name}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{addr.street}</p>
                    <p className="text-xs text-muted-foreground">{addr.city}, {addr.state} {addr.zip}</p>
                    <p className="text-xs text-muted-foreground">{addr.phone}</p>
                  </div>
                  {selectedAddress?.id === addr.id && <Check className="w-4 h-4 text-primary ml-auto" />}
                </div>
              </motion.button>
            ))}

            {showAddAddress ? (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="bg-card border border-border rounded-lg p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <h3 className="text-sm font-bold text-card-foreground">New Address</h3>
                  <button onClick={() => setShowAddAddress(false)}><X className="w-4 h-4 text-muted-foreground" /></button>
                </div>
                {[
                  { key: "label", placeholder: "Label (e.g. Home, Office)" },
                  { key: "name", placeholder: "Full Name" },
                  { key: "phone", placeholder: "Phone Number" },
                  { key: "street", placeholder: "Street Address" },
                  { key: "city", placeholder: "City" },
                  { key: "state", placeholder: "State" },
                  { key: "zip", placeholder: "ZIP Code" },
                ].map(({ key, placeholder }) => (
                  <input
                    key={key}
                    value={newAddr[key as keyof typeof newAddr]}
                    onChange={(e) => setNewAddr((p) => ({ ...p, [key]: e.target.value }))}
                    placeholder={placeholder}
                    className="w-full px-3 py-2 rounded-md border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                ))}
                <motion.button whileTap={{ scale: 0.97 }} onClick={handleAddAddress} className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold">
                  Save Address
                </motion.button>
              </motion.div>
            ) : (
              <motion.button whileTap={{ scale: 0.97 }} onClick={() => setShowAddAddress(true)} className="w-full flex items-center justify-center gap-2 py-3 rounded-lg border-2 border-dashed border-border text-sm font-medium text-muted-foreground">
                <Plus className="w-4 h-4" /> Add New Address
              </motion.button>
            )}

            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={() => selectedAddress && setStep("payment")}
              disabled={!selectedAddress}
              className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-sm disabled:opacity-50"
            >
              Continue to Payment
            </motion.button>
          </motion.div>
        )}

        {/* PAYMENT STEP */}
        {step === "payment" && (
          <motion.div key="payment" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="px-4 space-y-3">
            <h2 className="text-sm font-bold text-foreground">Select Payment Method</h2>
            {[
              { method: "card" as PaymentMethod, icon: CreditCard, label: "Credit / Debit Card", desc: "Visa, Mastercard, Amex" },
              { method: "upi" as PaymentMethod, icon: Smartphone, label: "UPI", desc: "Google Pay, PhonePe, Paytm" },
              { method: "cod" as PaymentMethod, icon: Banknote, label: "Cash on Delivery", desc: "Pay when you receive" },
            ].map(({ method, icon: Icon, label, desc }) => (
              <motion.button
                key={method}
                whileTap={{ scale: 0.98 }}
                onClick={() => setPaymentMethod(method)}
                className={`w-full flex items-center gap-4 p-4 rounded-lg border-2 transition-colors ${
                  paymentMethod === method ? "border-primary bg-accent" : "border-border bg-card"
                }`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${paymentMethod === method ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold text-card-foreground">{label}</p>
                  <p className="text-xs text-muted-foreground">{desc}</p>
                </div>
                {paymentMethod === method && <Check className="w-4 h-4 text-primary ml-auto" />}
              </motion.button>
            ))}

            {paymentMethod === "card" && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="bg-card border border-border rounded-lg p-4 space-y-3">
                <input placeholder="Card Number" defaultValue="4242 4242 4242 4242" className="w-full px-3 py-2 rounded-md border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground" />
                <div className="flex gap-3">
                  <input placeholder="MM/YY" defaultValue="12/28" className="flex-1 px-3 py-2 rounded-md border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground" />
                  <input placeholder="CVV" defaultValue="123" className="w-20 px-3 py-2 rounded-md border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground" />
                </div>
                <input placeholder="Name on Card" defaultValue="John Doe" className="w-full px-3 py-2 rounded-md border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground" />
              </motion.div>
            )}

            {paymentMethod === "upi" && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="bg-card border border-border rounded-lg p-4">
                <input placeholder="Enter UPI ID (e.g. john@upi)" defaultValue="user@upi" className="w-full px-3 py-2 rounded-md border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground" />
              </motion.div>
            )}

            <motion.button whileTap={{ scale: 0.97 }} onClick={() => setStep("review")} className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-sm">
              Review Order
            </motion.button>
          </motion.div>
        )}

        {/* REVIEW STEP */}
        {step === "review" && !paymentResult && (
          <motion.div key="review" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="px-4 space-y-4">
            {/* Items */}
            <div className="bg-card rounded-lg border border-border p-4">
              <h3 className="text-sm font-bold text-card-foreground mb-3">Items ({totalItems})</h3>
              {items.map((item) => (
                <div key={item.product.id} className="flex gap-3 py-2 border-b border-border last:border-0">
                  <img src={item.product.image} alt={item.product.name} className="w-12 h-12 rounded object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-card-foreground line-clamp-1">{item.product.name}</p>
                    <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                  </div>
                  <p className="text-sm font-semibold text-card-foreground">${(item.product.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>

            {/* Address */}
            <div className="bg-card rounded-lg border border-border p-4">
              <h3 className="text-sm font-bold text-card-foreground mb-1">Delivering to</h3>
              <p className="text-xs text-muted-foreground">{selectedAddress?.name} — {selectedAddress?.street}, {selectedAddress?.city}</p>
            </div>

            {/* Payment */}
            <div className="bg-card rounded-lg border border-border p-4">
              <h3 className="text-sm font-bold text-card-foreground mb-1">Payment</h3>
              <p className="text-xs text-muted-foreground capitalize">{paymentMethod === "cod" ? "Cash on Delivery" : paymentMethod === "upi" ? "UPI" : "Credit/Debit Card"}</p>
            </div>

            {/* Summary */}
            <div className="bg-card rounded-lg border border-border p-4 space-y-2">
              <h3 className="text-sm font-bold text-card-foreground">Order Summary</h3>
              <div className="flex justify-between text-xs"><span className="text-muted-foreground">Subtotal</span><span className="text-card-foreground">${totalPrice.toFixed(2)}</span></div>
              <div className="flex justify-between text-xs"><span className="text-muted-foreground">Tax (8%)</span><span className="text-card-foreground">${tax.toFixed(2)}</span></div>
              <div className="flex justify-between text-xs"><span className="text-muted-foreground">Delivery</span><span className="text-success font-medium">{deliveryFee === 0 ? "FREE" : `$${deliveryFee.toFixed(2)}`}</span></div>
              <div className="border-t border-border pt-2 flex justify-between">
                <span className="text-sm font-bold text-card-foreground">Total</span>
                <span className="text-lg font-bold text-card-foreground">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={handlePlaceOrder}
              disabled={isProcessing}
              className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-sm disabled:opacity-70 flex items-center justify-center gap-2"
            >
              {isProcessing ? <><Loader2 className="w-4 h-4 animate-spin" /> Processing Payment...</> : `Pay $${grandTotal.toFixed(2)}`}
            </motion.button>
          </motion.div>
        )}

        {/* PAYMENT RESULT */}
        {paymentResult && (
          <motion.div key="result" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center pt-20 px-6">
            {paymentResult === "success" ? (
              <>
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200 }}>
                  <CheckCircle2 className="w-20 h-20 text-success" />
                </motion.div>
                <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-xl font-bold text-foreground mt-4">Payment Successful!</motion.p>
                <p className="text-sm text-muted-foreground mt-1">Redirecting to your order...</p>
              </>
            ) : (
              <>
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200 }}>
                  <XCircle className="w-20 h-20 text-destructive" />
                </motion.div>
                <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-xl font-bold text-foreground mt-4">Payment Failed</motion.p>
                <motion.button whileTap={{ scale: 0.97 }} onClick={() => setPaymentResult(null)} className="mt-6 px-8 py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm">Try Again</motion.button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CheckoutPage;
