import { useContext } from "react";
import { DarkModeContext } from "../context/DarkModeContext";


const Home = () => {
    const context = useContext(DarkModeContext);

    const { darkMode, toggleDarkMode } = context;

    return (
        <div className={`${darkMode ? "bg-sky-950" : "bg-orange-100"} flex flex-col justify-center items-center min-h-screen border-box`}>
          <h1 className={`${darkMode ? "text-gray-300" : "text-sky-950 "} font-bold text-2xl`}>Home</h1>
          <button
            onClick={toggleDarkMode}
            className={`mt-3 px-4 py-2 rounded-xl ${darkMode ? "bg-orange-100 text-gray-500 font-medium" : "bg-gray-400 text-sky-950 font-medium"}`}
          >
            Toggle Dark Mode
          </button>
        </div>
      );
}
export default Home;

