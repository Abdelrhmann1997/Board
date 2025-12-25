import { useEffect, useState } from "react";
import iconLight from "../assets/icon-light-theme.svg";
import iconDark from "../assets/icon-dark-theme.svg";

const activeCircleStyles = "flex items-center justify-center w-6 h-6 mytransition rounded-full";

const ThemeSwitcher = () => {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const localTheme = localStorage.getItem("theme");

    toggleTheme(localTheme);
  }, []);

  const toggleTheme = (theme) => {
    if (!theme) return;

    if (theme === "dark") {
      document.documentElement.classList.add(theme);
    } else {
      document.documentElement.classList.remove("dark");
    }

    localStorage.setItem("theme", theme);
    setTheme(theme);
  };

  return (
    <div className="flex w-30 h-10 items-center justify-around  rounded-full bg-(--lines-light) dark:bg-(--very-dark-grey)">
      <button
        className={`${activeCircleStyles} ${theme === "light" ? "bg-white" : ""}`}
        onClick={() => toggleTheme("light")}
      >
        <img src={iconLight} alt="" className="fill-gray-800 dark:fill-gray-100"/>
      </button>
      <button
        className={`${activeCircleStyles} ${theme === "dark" ? "bg-white" : ""}`}
        onClick={() => toggleTheme("dark")}
      >
        <img src={iconDark} alt="" className="fill-white dark:fill-gray-900"/>
      </button>
    </div>
  );
};

export default ThemeSwitcher;
