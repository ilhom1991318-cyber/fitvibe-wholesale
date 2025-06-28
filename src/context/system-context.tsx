'use client'
import React, { createContext, useContext, useState, ReactNode } from 'react';

type Category = {
  id: number;
  name_uz: string;
  name_ru: string;
  name_en: string;
};

type SystemType = {
  categories?: Category[];
};

type SystemContextType = {
  system: SystemType;
  setSystem: React.Dispatch<React.SetStateAction<SystemType>>;
};

const defaultValue: SystemContextType = {
  system: {},
  setSystem: () => {},
};

const SystemContext = createContext<SystemContextType>(defaultValue);

export const SystemProvider = ({ children }: { children: ReactNode }) => {
  const [system, setSystem] = useState<SystemType>({});

  return (
      <SystemContext.Provider value={{ system, setSystem }}>
        {children}
      </SystemContext.Provider>
  );
};

export const useSystem = () => {
  const context = useContext(SystemContext);
  if (!context) {
    throw new Error('useSystem must be used inside a SystemProvider');
  }
  return context;
};
