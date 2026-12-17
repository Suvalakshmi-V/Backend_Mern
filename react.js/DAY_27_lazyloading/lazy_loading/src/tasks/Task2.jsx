
import { useTheme } from "../context/ThemeContext";

const Task2 = () => {

    const { theme, setTheme } = useTheme();

    return (

        <div className="space-y-5">

            <h1 className="text-2xl font-bold">
                Global Theme Toggle
            </h1>

            <div className={`border rounded-lg p-6 space-y-4 ${
                theme === "dark"
                    ? "bg-gray-900 text-white"
                    : "bg-gray-100 text-gray-900"
            }`}>

                <h2 className="text-xl font-bold">
                    Home Page
                </h2>

                <p>
                    Current Theme: {theme}
                </p>

                <p>
                    This theme is shared using React Context.
                </p>

                <button
                    onClick={() =>
                        setTheme(theme === "light" ? "dark" : "light")
                    }
                    className="bg-gray-600 text-white px-4 py-2 rounded"
                >
                    Change Theme
                </button>

            </div>

            <div className={`border rounded-lg p-6 ${
                theme === "dark"
                    ? "bg-pink-400 text-white"
                    : "bg-gray-100 text-gray-900"
            }`}>

                <h2 className="text-xl font-bold mb-2">
                    Profile Page
                </h2>

                <p>
                    Profile also uses the same global theme.
                </p>

            </div>

        </div>

    );

};

export default Task2;
