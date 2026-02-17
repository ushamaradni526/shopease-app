import React, { createContext, useContext, useState, useCallback } from "react";
import type { CartItem } from "@/contexts/CartContext";

export interface Address {
  id: string;
  label: string;
  name: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  zip: string;
}

export type PaymentMethod = "card" | "upi" | "cod";

export type OrderStatus = "placed" | "packed" | "shipped" | "out_for_delivery" | "delivered";

export interface Order {
  id: string;
  items: CartItem[];
  address: Address;
  paymentMethod: PaymentMethod;
  subtotal: number;
  tax: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
  placedAt: string;
  estimatedDelivery: string;
  statusHistory: { status: OrderStatus; timestamp: string }[];
}

interface OrderContextType {
  orders: Order[];
  addresses: Address[];
  placeOrder: (items: CartItem[], address: Address, paymentMethod: PaymentMethod) => Promise<Order>;
  addAddress: (address: Omit<Address, "id">) => Address;
  removeAddress: (id: string) => void;
  getOrder: (id: string) => Order | undefined;
  advanceOrderStatus: (id: string) => void;
}

const OrderContext = createContext<OrderContextType | null>(null);

export const useOrders = () => {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error("useOrders must be inside OrderProvider");
  return ctx;
};

const ORDER_STATUSES: OrderStatus[] = ["placed", "packed", "shipped", "out_for_delivery", "delivered"];

const defaultAddresses: Address[] = [
  {
    id: "addr-1",
    label: "Home",
    name: "John Doe",
    phone: "+1 234-567-8900",
    street: "123 Main Street, Apt 4B",
    city: "New York",
    state: "NY",
    zip: "10001",
  },
  {
    id: "addr-2",
    label: "Work",
    name: "John Doe",
    phone: "+1 234-567-8900",
    street: "456 Office Park, Suite 200",
    city: "New York",
    state: "NY",
    zip: "10018",
  },
];

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [addresses, setAddresses] = useState<Address[]>(defaultAddresses);

  const addAddress = useCallback((addr: Omit<Address, "id">): Address => {
    const newAddr: Address = { ...addr, id: `addr-${Date.now()}` };
    setAddresses((prev) => [...prev, newAddr]);
    return newAddr;
  }, []);

  const removeAddress = useCallback((id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const placeOrder = useCallback(
    async (items: CartItem[], address: Address, paymentMethod: PaymentMethod): Promise<Order> => {
      // Simulate payment processing
      await new Promise((r) => setTimeout(r, 2000));

      const subtotal = items.reduce((s, i) => s + i.product.price * i.quantity, 0);
      const tax = Math.round(subtotal * 0.08 * 100) / 100;
      const deliveryFee = subtotal > 50 ? 0 : 4.99;
      const now = new Date();
      const estimated = new Date(now);
      estimated.setDate(estimated.getDate() + 5);

      const order: Order = {
        id: `ORD-${Date.now().toString(36).toUpperCase()}`,
        items,
        address,
        paymentMethod,
        subtotal,
        tax,
        deliveryFee,
        total: Math.round((subtotal + tax + deliveryFee) * 100) / 100,
        status: "placed",
        placedAt: now.toISOString(),
        estimatedDelivery: estimated.toISOString(),
        statusHistory: [{ status: "placed", timestamp: now.toISOString() }],
      };

      setOrders((prev) => [order, ...prev]);

      // Auto-advance status for demo
      const advanceDelays = [8000, 16000, 24000, 32000];
      advanceDelays.forEach((delay, i) => {
        setTimeout(() => {
          setOrders((prev) =>
            prev.map((o) => {
              if (o.id !== order.id) return o;
              const nextStatus = ORDER_STATUSES[i + 1];
              if (!nextStatus || ORDER_STATUSES.indexOf(o.status) >= i + 1) return o;
              return {
                ...o,
                status: nextStatus,
                statusHistory: [...o.statusHistory, { status: nextStatus, timestamp: new Date().toISOString() }],
              };
            })
          );
        }, delay);
      });

      return order;
    },
    []
  );

  const getOrder = useCallback((id: string) => orders.find((o) => o.id === id), [orders]);

  const advanceOrderStatus = useCallback((id: string) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== id) return o;
        const idx = ORDER_STATUSES.indexOf(o.status);
        if (idx >= ORDER_STATUSES.length - 1) return o;
        const next = ORDER_STATUSES[idx + 1];
        return {
          ...o,
          status: next,
          statusHistory: [...o.statusHistory, { status: next, timestamp: new Date().toISOString() }],
        };
      })
    );
  }, []);

  return (
    <OrderContext.Provider
      value={{ orders, addresses, placeOrder, addAddress, removeAddress, getOrder, advanceOrderStatus }}
    >
      {children}
    </OrderContext.Provider>
  );
};
