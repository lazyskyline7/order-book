import { createContext } from "react";

export const MaxTotalContext = createContext<{
  maxTotal: number;
  setMaxTotal: (maxTotal: number) => void;
}>({ maxTotal: 0, setMaxTotal: () => {} });