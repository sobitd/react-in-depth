import { useContextSelector } from "use-context-selector";
import { DarkModeContext } from '../context/ThemeContext';

const ThemeToggle = () => {
    const darkMode = useContextSelector(DarkModeContext, (ctx) => ctx.darkMode);
    const toggleDarkMode = useContextSelector(DarkModeContext, (ctx) => ctx.toggleDarkMode);

    return (
        <button onClick={toggleDarkMode}>
            {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
    )
}

export default ThemeToggle;