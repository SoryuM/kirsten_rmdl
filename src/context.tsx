import React, { createContext, useState } from "react";

/** Product type used across the app */
export type Product = {
  item_name: string;
  item_cost: number;
  item_quantity: number;
  description: string;
  stock: number;
  image?: string;
};

type AppContextType = {
  items: Product[];
  setItems: React.Dispatch<React.SetStateAction<Product[]>>;
};

export const AppContext = createContext<AppContextType>({
  items: [],
  setItems: () => {},
});

/** AppProvider wraps the app and provides product state */
export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<Product[]>([]);
  return (
    <AppContext.Provider value={{ items, setItems }}>
      {children}
    </AppContext.Provider>
  );
};
