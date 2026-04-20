import { createContext , useState } from "react";

//create context (usecontext will read from this)
export const ThemeContext = createContext ();

//provider
export const ThemeProvider = ({children}) => {
    const [theme , setTheme] = useState("light")
    

    const toggleTheme = () => {
        setTheme (prev => (prev === "light" ? "dark" : "light"));
    };

    return (
        // providing value
        <ThemeContext.Provider value={{theme , toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    );
};