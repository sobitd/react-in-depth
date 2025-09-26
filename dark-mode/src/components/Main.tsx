import { memo, useContext } from 'react';
import Header from './Header';
import { DarkModeContext } from '../context/ThemeContext';

const Main = memo(
    function Main() {
        const { darkMode} = useContext(DarkModeContext);
        const style = {
            color: darkMode ? "white" : "black",
            backgroundColor: darkMode ? "black" : "white",
            minHeight: "100vh",
            minWidth: "100vw",
            transition: "background-color 0.3s ease",
            boxSizing: "border-box",
        }

        return (
            <main style={style}>
                <Header />
                <h1>React in Depth</h1>
            </main>
        )
    }
)

export default Main;