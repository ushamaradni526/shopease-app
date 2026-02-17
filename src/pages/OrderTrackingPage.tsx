import { motion } from "framer-motion";
import { ArrowLeft, Package, Box, Truck, MapPin, CheckCircle2, Clock } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { useOrders, type OrderStatus } from "@/contexts/OrderContext";
import BottomNav from "@/components/BottomNav";

const stages: { status: OrderStatus; label: string; icon: React.ElementType }[] = [
  { status: "placed", label: "Order Placed", icon: Package },
  { status: "packed", label: "Packed", icon: Box },
  { status: "shipped", label: "Shipped", icon: Truck },
  { status: "out_for_delivery", label: "Out for Delivery", icon: MapPin },
  { status: "delivered", label: "Delivered", icon: CheckCircle2 },
];

const ORDER_STATUSES: OrderStatus[] = ["placed", "packed", "shipped", "out_for_delivery", "delivered"];

const OrderTrackingPage = () => {
  const { id } = useParams<{ id: string }>();
  const { getOrder } = useOrders();
  const navigate = useNavigate();
  const order = getOrder(id || "");

  if (!order) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center">
        <p className="text-foreground font-semibold">Order not found</p>
        <button onClick={() => navigate("/orders")} className="mt-4 text-primary text-sm font-medium">Back to Orders</button>
      </div>
    );
  }

  const currentIdx = ORDER_STATUSES.indexOf(order.status);
  const estimatedDate = new Date(order.estimatedDelivery).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="sticky top-0 z-40 flex items-center gap-3 px-4 py-3 bg-card border-b border-border">
        <button onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <h1 className="text-base font-bold text-foreground">Order {order.id}</h1>
      </div>

      <div className="px-4 pt-4 space-y-4">
        {/* Status banner */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center gap-2 mb-1">
            <Clock className="w-4 h-4 text-primary" />
            <span className="text-xs font-medium text-muted-foreground">Estimated Delivery</span>
          </div>
          <p className="text-lg font-bold text-card-foreground">{order.status === "delivered" ? "Delivered!" : estimatedDate}</p>
        </motion.div>

        {/* Timeline tracker */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-card border border-border rounded-lg p-4">
          <h3 className="text-sm font-bold text-card-foreground mb-4">Delivery Status</h3>
          <div className="relative">
            {stages.map((stage, i) => {
              const completed = i <= currentIdx;
              const isCurrent = i === currentIdx;
              const Icon = stage.icon;
              const historyEntry = order.statusHistory.find((h) => h.status === stage.status);

              return (
                <div key={stage.status} className="flex gap-3 relative">
                  {/* Connector line */}
                  {i < stages.length - 1 && (
                    <div className="absolute left-[15px] top-8 w-0.5 h-[calc(100%-8px)]">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: completed && i < currentIdx ? "100%" : "0%" }}
                        transition={{ delay: i * 0.3, duration: 0.5 }}
                        className="bg-primary w-full"
                      />
                      <div className="absolute inset-0 bg-muted w-full -z-10" />
                    </div>
                  )}

                  {/* Icon */}
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: i * 0.15 }}
                    className={`w-8 h-8 rounded-full flex items-center justify-center z-10 flex-shrink-0 ${
                      completed ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                    } ${isCurrent ? "ring-4 ring-primary/20" : ""}`}
                  >
                    <Icon className="w-4 h-4" />
                  </motion.div>

                  {/* Label */}
                  <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.15 }} className="pb-6">
                    <p className={`text-sm font-semibold ${completed ? "text-card-foreground" : "text-muted-foreground"}`}>{stage.label}</p>
                    {historyEntry && (
                      <p className="text-[10px] text-muted-foreground mt-0.5">
                        {new Date(historyEntry.timestamp).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}
                      </p>
                    )}
                    {isCurrent && !historyEntry && <p className="text-[10px] text-primary font-medium mt-0.5">In progress...</p>}
                  </motion.div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Items */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-card border border-border rounded-lg p-4">
          <h3 className="text-sm font-bold text-card-foreground mb-3">Order Items</h3>
          {order.items.map((item) => (
            <div key={item.product.id} className="flex gap-3 py-2 border-b border-border last:border-0">
              <img src={item.product.image} alt={item.product.name} className="w-12 h-12 rounded object-cover" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-card-foreground line-clamp-1">{item.product.name}</p>
                <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
              </div>
              <p className="text-sm font-semibold text-card-foreground">${(item.product.price * item.quantity).toFixed(2)}</p>
            </div>
          ))}
        </motion.div>

        {/* Summary */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-card border border-border rounded-lg p-4 space-y-2">
          <div className="flex justify-between text-xs"><span className="text-muted-foreground">Subtotal</span><span className="text-card-foreground">${order.subtotal.toFixed(2)}</span></div>
          <div className="flex justify-between text-xs"><span className="text-muted-foreground">Tax</span><span className="text-card-foreground">${order.tax.toFixed(2)}</span></div>
          <div className="flex justify-between text-xs"><span className="text-muted-foreground">Delivery</span><span className="text-success font-medium">{order.deliveryFee === 0 ? "FREE" : `$${order.deliveryFee.toFixed(2)}`}</span></div>
          <div className="border-t border-border pt-2 flex justify-between">
            <span className="text-sm font-bold text-card-foreground">Total</span>
            <span className="text-lg font-bold text-card-foreground">${order.total.toFixed(2)}</span>
          </div>
          <div className="text-xs text-muted-foreground pt-1">
            Paid via <span className="capitalize font-medium">{order.paymentMethod === "cod" ? "Cash on Delivery" : order.paymentMethod === "upi" ? "UPI" : "Card"}</span>
          </div>
        </motion.div>

        {/* Delivery address */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="bg-card border border-border rounded-lg p-4">
          <h3 className="text-sm font-bold text-card-foreground mb-1">Delivery Address</h3>
          <p className="text-xs text-muted-foreground">{order.address.name} · {order.address.phone}</p>
          <p className="text-xs text-muted-foreground">{order.address.street}, {order.address.city}, {order.address.state} {order.address.zip}</p>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
};

export default OrderTrackingPage;
