import React from "react";

interface CartItem {
  id: number;
  name: string;
  description: string;
  price: number;
  count: number;
  image: string;
}

type CartAction =
  | { type: 'ADD_ITEM'; meal: CartItem }
  | { type: 'REMOVE_ITEM'; meal: CartItem }
  | { type: 'CLEAR_CART' }

const cartContext = React.createContext({
  items: [] as CartItem[],
  totalCount: 0,
  totalPrice: 0,
  dispatchCart: (action: CartAction) => {},
});

export default cartContext;
