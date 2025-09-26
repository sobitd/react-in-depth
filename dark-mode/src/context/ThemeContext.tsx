import { createContext, useState, useEffect, ReactNode } from "react";

interface ThemeContextType {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export const DarkModeContext = createContext<ThemeContextType>({
    darkMode: false,
    toggleDarkMode: () => {},
});

interface Props {
    children: ReactNode;
}

export const ThemeProvider = ({ children }: Props) => {
    const [ darkMode, setDarkMode ] = useState<boolean>(
        () => {
            const savedMode = localStorage.getItem('dark-mode');
            return savedMode === 'true' || false;
        }
    );

    useEffect(() => {
        localStorage.setItem('dark-mode', darkMode);
        document.body.className = darkMode ? 'dark-mode' : '';
    }, [darkMode]);

    const toggleDarkMode = () => {
        setDarkMode((prevMode) => !prevMode);
    };

    return (
        <DarkModeContext.Provider value={{ darkMode, toggleDarkMode }}>
            {children}
        </DarkModeContext.Provider>
    );
};

