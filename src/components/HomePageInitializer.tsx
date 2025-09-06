"use client";

import { useEffect } from "react";
import { useSystem } from "@/context/system-context";

const HomePageInitializer = () => {
  const { setSelectedShop } = useSystem();

  useEffect(() => {
    // Clear selected shop when home page loads
    setSelectedShop(null);
  }, [setSelectedShop]);

  return null; // This component doesn't render anything
};

export default HomePageInitializer;
