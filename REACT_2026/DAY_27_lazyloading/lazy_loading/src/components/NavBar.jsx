
import { NavLink } from "react-router-dom";
import { ShoppingCart, Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useCart } from "../context/CartContext";

const Navbar = () => {

    const { theme, setTheme } = useTheme();
    const { cartCount } = useCart();

    const navItems = [
        { name: "Task 1", path: "/task1" },
        { name: "Task 2", path: "/task2" },
        { name: "Task 3", path: "/task3" },
        { name: "Task 4", path: "/task4" },
        { name: "Task 5", path: "/task5" }
    ];

    return (

        <nav className="bg-gray-500 px-6 py-4 flex justify-between items-center flex-wrap gap-4">

            <h2 className="text-xl font-bold text-gray-800">Lazy-Loading Tasks </h2>

            <div className="flex items-center gap-5 flex-wrap">

                {navItems.map((item) => (

                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            isActive
                                ? "font-bold text-black"
                                : "text-white"
                        }
                    >
                        {item.name}
                    </NavLink>

                ))}

                <button
                    onClick={() =>
                        setTheme(theme === "light" ? "dark" : "light")
                    }
                    className="text-gray-800"
                    title="Change theme"
                >
                    {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
                </button>

                <NavLink to="/task5" className="flex items-center gap-1 text-gray-800">
                    <ShoppingCart size={20} />
                    <span>{cartCount}</span>
                </NavLink>

            </div>

        </nav>

    );

};

export default Navbar;
