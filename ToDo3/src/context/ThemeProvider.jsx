import React, { useState } from "react";
import { ThemeContext } from "./ThemeContext";

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState < "light" | "dark" > ("light");

  const toggleTheme = () => {

    setTheme((prev) => {
      const changeTheme = prev === "light" ? "dark" : "light"
      localStorage.setItem("changaTheme", changeTheme);
      return changeTheme
    });
  }



  const value = { theme, toggleTheme };

  return (
    <ThemeContext.Provider value={value}>
      <div>{children}</div>
    </ThemeContext.Provider>
  );
};
