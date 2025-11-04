import React from "react";

interface CartItem {
  id: number;
  name: string;
  description: string;
  price: number;
  count: number;
  image: string;
}

const cartContext = React.createContext({
  items: [] as CartItem[],
  totalCount: 0,
  totalPrice: 0,
  addItem: (item: CartItem) => {},
  removeItem: (item: CartItem) => {},
  clearCart: () => {},
});

export default cartContext;
