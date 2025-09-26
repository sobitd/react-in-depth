import { useContext, type ReactNode } from "react";
import { RadioGroupContext, RadioOptionContext } from "./context";

interface OptionProps {
  value: string;
  icon?: ReactNode;
  isPopular?: boolean;
  children: ReactNode;
}

export function Option({ value, icon, isPopular, children }: OptionProps) {
    const { name, selectedValue, onChange } = useContext(RadioGroupContext)
    const isSelected = selectedValue === value;
    return (
        <label 
            style={{
                display: "block",
                marginBottom: "0.5rem",
                ...(isPopular ? { border: "1px dashed red", padding: "4px" } : {}),
                }}
            >
            {icon}
            <input
                type="radio"
                value={value}
                name={name}
                checked={isSelected}
                onChange={() => onChange(value)}
            />
            <RadioOptionContext.Provider value={isSelected}>
                {children}
            </RadioOptionContext.Provider>
            {isPopular ? <strong> Popular!</strong> : null}
        </label>
    );
}