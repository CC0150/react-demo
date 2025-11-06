// import React from "react";
import { create } from "zustand";

interface CartItem {
  id: number;
  name: string;
  description: string;
  price: number;
  count: number;
  image: string;
}

interface CartState {
  items: CartItem[];
  totalCount: number;
  totalPrice: number;
  addItem: (item: CartItem) => void;
  removeItem: (item: CartItem) => void;
  clearCart: () => void;
}

const useCartStore = create<CartState>((set) => ({
  items: [] as CartItem[],
  totalCount: 0,
  totalPrice: 0,
  addItem: (item: CartItem) => {
    set((state) => {
      const index = state.items.indexOf(item);
      if (index === -1) {
        item.count = 1;
        state.items = [...state.items, item];
      } else {
        state.items[index].count++;
      }
      state.totalCount++;
      state.totalPrice += item.price;
      return {
        items: state.items,
        totalCount: state.totalCount,
        totalPrice: state.totalPrice,
      };
    });
  },
  removeItem: (item: CartItem) => {
    set((state) => {
      state.totalCount--;
      state.totalPrice -= item.price;
      if (item.count > 0) {
        item.count--;
      } else {
        state.items = state.items.filter((i) => i.id !== item.id);
      }
      return {
        items: state.items,
        totalCount: state.totalCount,
        totalPrice: state.totalPrice,
      };
    });
  },
  clearCart: () => {
    set((state) => {
      state.items.forEach((item) => (item.count = 0));
      state.items = [];
      state.totalCount = 0;
      state.totalPrice = 0;
      return {
        items: state.items,
        totalCount: state.totalCount,
        totalPrice: state.totalPrice,
      };
    });
  },
}));

export default useCartStore;
