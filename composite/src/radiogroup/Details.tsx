import { useContext, ReactNode } from "react";
import { RadioOptionContext } from "./context";

interface DetailsProps {
  children: ReactNode;
}

export function Details({ children }: DetailsProps) {
    const isSelected = useContext(RadioOptionContext);
    return isSelected ? children : null;
}