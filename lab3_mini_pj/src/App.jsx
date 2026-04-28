import React from "react";
import { ThemeProvider } from "./context/TvcThemeContext";
import TvcThemeToggle from "./components/TvcThemeToggle";
import TvcTodoList from "./components/TvcTodoList";
import "./index.css"; 

export default function App() {
    return (
        <ThemeProvider>
            <div>
                <TvcThemeToggle />
                <TvcTodoList />
            </div>
        </ThemeProvider>
    );
}