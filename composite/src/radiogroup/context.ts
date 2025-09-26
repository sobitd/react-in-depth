import { createContext } from "react";

export interface RadioGroupContextType {
  name: string;
  selectedValue: string;
  onChange: (value: string) => void;
}

export const RadioGroupContext = createContext<RadioGroupContextType>({
  name: "",
  selectedValue: "",
  onChange: () => {},
});

export const RadioOptionContext = createContext<boolean>(false);
