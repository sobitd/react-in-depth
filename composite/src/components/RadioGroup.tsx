import { useState, type ReactNode } from "react";
import { RadioGroupContext } from "../radiogroup/context";
import { Option } from "../radiogroup/Option";
import { Details } from "../radiogroup/Details";

interface RadioOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
  postfix?: string;
  details?: React.ReactNode;
  isPopular?: boolean;
}

interface Props {
    name: string;
    options?: RadioOption[];
    onChange: (value: string) => void;
    children: ReactNode;
}

export function RadioGroup({ name, children, onChange }: Props) {
    const [selectedValue, setSelectedValue] = useState("");
    const handleChange = (value: string) => {
        setSelectedValue(value);
        if (onChange) {
            onChange(value);
        }
    };

    const contextValue = {
        name,
        selectedValue,
        onChange: handleChange,
    };
    
    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
            }}
        >
            <RadioGroupContext.Provider value={contextValue}>
                {children}
            </RadioGroupContext.Provider>
        </div>
    );
} 

RadioGroup.Option = Option;
RadioGroup.Details = Details;