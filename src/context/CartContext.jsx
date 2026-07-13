import { createContext, useContext, useMemo, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [orderType, setOrderType] = useState('pickup');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [tableId, setTableId] = useState(null);

  const addItem = (item) => {
    setItems((prev) => {
      const existing = prev.find((p) => p.key === item.key);
      if (existing) return prev.map((p) => (p.key === item.key ? { ...p, qty: p.qty + item.qty } : p));
      return [...prev, item];
    });
  };
  const updateQty = (key, delta) =>
    setItems((prev) => prev.map((p) => (p.key === key ? { ...p, qty: p.qty + delta } : p)).filter((p) => p.qty > 0));
  const removeItem = (key) => setItems((prev) => prev.filter((p) => p.key !== key));
  const clear = () => setItems([]);

  const subtotal = useMemo(() => items.reduce((s, i) => s + i.unitPrice * i.qty, 0), [items]);
  const itemCount = useMemo(() => items.reduce((s, i) => s + i.qty, 0), [items]);

  return (
    <CartContext.Provider value={{ items, addItem, updateQty, removeItem, clear, subtotal, itemCount, orderType, setOrderType, drawerOpen, setDrawerOpen, tableId, setTableId }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
