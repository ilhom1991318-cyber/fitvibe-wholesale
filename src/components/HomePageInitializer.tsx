"use client";

import { useEffect } from "react";
import { useSystem } from "@/context/system-context";

const HomePageInitializer = () => {
  const { setSelectedShop, system } = useSystem();

  useEffect(() => {
    // Clear selected shop when home page loads
    if(system.selectedShop){
      setSelectedShop(null);
    }
  }, []); // Empty dependency array - run only once on mount

  return null; // This component doesn't render anything
};

export default HomePageInitializer;
