import { motion } from "framer-motion";
import { ArrowLeft, Package, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useOrders } from "@/contexts/OrderContext";
import BottomNav from "@/components/BottomNav";

const statusLabels: Record<string, string> = {
  placed: "Order Placed",
  packed: "Packed",
  shipped: "Shipped",
  out_for_delivery: "Out for Delivery",
  delivered: "Delivered",
};

const statusColors: Record<string, string> = {
  placed: "bg-primary/20 text-primary",
  packed: "bg-accent text-accent-foreground",
  shipped: "bg-primary/20 text-primary",
  out_for_delivery: "bg-warning/20 text-warning-foreground",
  delivered: "bg-success/20 text-success",
};

const OrdersPage = () => {
  const { orders } = useOrders();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="sticky top-0 z-40 flex items-center gap-3 px-4 py-3 bg-card border-b border-border">
        <button onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <h1 className="text-base font-bold text-foreground">My Orders</h1>
      </div>

      {orders.length === 0 ? (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center justify-center pt-24 px-6">
          <Package className="w-16 h-16 text-muted-foreground mb-4" />
          <p className="text-lg font-semibold text-foreground">No orders yet</p>
          <p className="text-sm text-muted-foreground mt-1 mb-6">Start shopping to see your orders here</p>
          <motion.button whileTap={{ scale: 0.97 }} onClick={() => navigate("/")} className="px-8 py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm">
            Shop Now
          </motion.button>
        </motion.div>
      ) : (
        <div className="px-4 pt-4 space-y-3">
          {orders.map((order, i) => (
            <motion.button
              key={order.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(`/order/${order.id}`)}
              className="w-full text-left bg-card rounded-lg border border-border p-4"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs text-muted-foreground">{order.id}</p>
                  <p className="text-sm font-semibold text-card-foreground mt-0.5">{order.items.length} item{order.items.length > 1 ? "s" : ""} · ${order.total.toFixed(2)}</p>
                  <p className="text-xs text-muted-foreground mt-1">{new Date(order.placedAt).toLocaleDateString()}</p>
                </div>
                <div className="flex items-center gap-1">
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${statusColors[order.status]}`}>
                    {statusLabels[order.status]}
                  </span>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </div>
              </div>
              <div className="flex gap-2 mt-3">
                {order.items.slice(0, 4).map((item) => (
                  <img key={item.product.id} src={item.product.image} alt="" className="w-10 h-10 rounded object-cover" />
                ))}
                {order.items.length > 4 && (
                  <div className="w-10 h-10 rounded bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground">+{order.items.length - 4}</div>
                )}
              </div>
            </motion.button>
          ))}
        </div>
      )}

      <BottomNav />
    </div>
  );
};

export default OrdersPage;
