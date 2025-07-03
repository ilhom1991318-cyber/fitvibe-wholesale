"use client";
import React, { createContext, useContext, useState, ReactNode } from "react";

type Category = {
  id: number;
  name_uz: string;
  name_ru: string;
  name_en: string;
};

type Favorite = number;

type CartItem = {
  product_id: number;
  quantity: number;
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
};

type SystemContextType = {
  system: SystemType;
  setSystem: React.Dispatch<React.SetStateAction<SystemType>>;
};

const defaultValue: SystemContextType = {
  system: {
    cart: [],
    favorites: [],
    parent_categories: [],
    addresses: [],
  },
  setSystem: () => {},
};

const SystemContext = createContext<SystemContextType>(defaultValue);

export const SystemProvider = ({ children }: { children: ReactNode }) => {
  const [system, setSystem] = useState<SystemType>(defaultValue.system);

  return (
    <SystemContext.Provider value={{ system, setSystem }}>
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
