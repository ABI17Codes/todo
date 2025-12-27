import { lazy, Suspense, useContext } from "react";
import { ThemeContext } from "./context/ThemeContext";
 

const Home = lazy(() => import("./pages/Home"));

const App = () => {
    const { theme } = useContext(ThemeContext);
  
  return (
    <div className={theme}> 
      <Suspense fallback={<h1 className="text-9xl">Loading...</h1>}>
        <Home />
      </Suspense>
    </div>
  );
};

export default App;
