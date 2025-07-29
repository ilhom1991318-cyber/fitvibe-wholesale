"use client";
import { Product } from "@/types/products";
import { WaitingProduct } from "@/types/waiting-products";
import React, { createContext, useContext, useState, ReactNode } from "react";

type Category = {
  id: number;
  name_uz: string;
  name_ru: string;
  name_en: string;
};

type Favorite = number;

export type CartItem = {
  product: Product;
  product_id: number;
  quantity: number;
  user_id: number;
};

export type Addresses = Address[];

export interface Address {
  id: number;
  user_id: number;
  address: string;
  lat: string;
  lng: string;
  is_default: number;
  created_at: string;
  updated_at: string;
}
type SystemType = {
  cart?: CartItem[];
  favorites?: Favorite[];
  parent_categories?: Category[];
  addresses?: Address[];
  waiting_products?: WaitingProduct[];
};

type SystemContextType = {
  system: SystemType;
  isCartDrawerOpen: boolean;
  setSystem: React.Dispatch<React.SetStateAction<SystemType>>;
  setOpenDrawer: React.Dispatch<React.SetStateAction<boolean>>;
};

const defaultValue: SystemContextType = {
  system: {
    cart: [],
    favorites: [],
    parent_categories: [],
    addresses: [],
    waiting_products: [],
  },
  isCartDrawerOpen: false,
  setOpenDrawer: () => { },
  setSystem: () => { },
};

const SystemContext = createContext<SystemContextType>(defaultValue);

export const SystemProvider = ({ children }: { children: ReactNode }) => {
  // localStorage-dan favorites-ni olish
  const getInitialFavorites = () => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("favorites");
      if (stored) {
        try {
          return JSON.parse(stored);
        } catch {
          return [];
        }
      }
    }
    return [];
  };

  const [system, setSystem] = useState<SystemType>({
    ...defaultValue.system,
    favorites: getInitialFavorites(),
  });

  const [isCartDrawerOpen, setOpenDrawer] = useState<boolean>(defaultValue.isCartDrawerOpen);

  return (
    <SystemContext.Provider value={{ system, setSystem, isCartDrawerOpen, setOpenDrawer }}>
      {children}
    </SystemContext.Provider>
  );
};

export const useSystem = () => {
  const context = useContext(SystemContext);
  if (!context) {
    throw new Error("useSystem must be used inside a SystemProvider");
  }
  return context;
};
