import Search from "@/components/Search";
import { Button } from "@/components/ui/button";
import { ThemeContext } from "@/context/ThemeContext";
import { useContext, useEffect, useRef } from "react";

const Home = () => {
  const { toggleTheme } = useContext(ThemeContext);

  const themeRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKey = () => {
      if (e.ctrlKey && e.key === "d") {
        e.preventDefault();
        toggleTheme();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [toggleTheme]);

  return (
    <div ref={themeRef}  className="dark:bg-black dark:text-white">
      <div className="max-w-5xl mx-auto py-10">
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-bold">To-Do List</h2>
          <div className=" flex gap-10">
            <Button className="dark:bg-white dark:text-black">ADD</Button>
            <Button
              onClick={toggleTheme}
              className="dark:bg-white dark:text-black"
            >
              Theme
            </Button>
          </div>
        </div>
        <div className="my-10">
          <Search />
        </div>
      </div>
    </div>
  );
};

export default Home;
