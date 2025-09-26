import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import { createContext } from "use-context-selector";
interface ThemeContextType {
    darkMode: boolean;
    toggleDarkMode: () => void;
}

// eslint-disable-next-line react-refresh/only-export-components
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
        localStorage.setItem('dark-mode', String(darkMode));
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

