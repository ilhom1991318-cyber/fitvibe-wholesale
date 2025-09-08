import { useSystem } from "@/context/system-context";
import { Shop } from "@/types/shops";

export const useSelectedShop = () => {
  const { system, setSelectedShop } = useSystem();
  
  return {
    selectedShop: system.selectedShop,
    setSelectedShop,
    clearSelectedShop: () => setSelectedShop(null),
    shops: system.shops || [],
  };
};
