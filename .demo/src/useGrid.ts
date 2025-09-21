import { useContext } from "react";
import { GridContext, type GridContextState } from "./GridContext";

export const useGrid = <T extends string = string>(): GridContextState<T> => {
  const context = useContext(GridContext);
  if (context === undefined) {
    throw new Error('useGrid must be used within a GridProvider');
  }
  return context;
};
