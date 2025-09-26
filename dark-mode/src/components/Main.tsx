import { useContextSelector } from "use-context-selector";
import Header from './Header';
import { DarkModeContext } from '../context/ThemeContext';

function Main() {
    const darkMode =  useContextSelector(DarkModeContext, (ctx) => ctx.darkMode);
    const style = {
        color: darkMode ? "white" : "black",
        backgroundColor: darkMode ? "black" : "white",
        minHeight: "100vh",
        minWidth: "100vw",
        transition: "background-color 0.3s ease",
    }

    return (
        <main style={style}>
            <Header />
            <h1>React in Depth</h1>
        </main>
    )
}

export default Main;