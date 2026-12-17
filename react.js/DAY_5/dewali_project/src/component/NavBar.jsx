import { useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {

    const navigate = useNavigate();

    const location = useLocation();

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "My Diwali 2026", path: "/my-diwali" },
        { name: "Gallery", path: "/gallery" },
        { name: "Celebrations", path: "/celebrations" }
    ];

    return (

        <nav className="bg-white shadow-sm border-b border-orange-100 px-8 py-5">

            <div className="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-5">

                {/* Logo */}

                <h1
                    onClick={() => navigate("/")}
                    className="text-2xl font-bold text-orange-700 cursor-pointer"
                >
                    🪔 Diwali<span className="text-yellow-600">2026</span>
                </h1>

                {/* Navigation */}

                <div className="flex items-center gap-6 flex-wrap">

                    {navLinks.map((item) => (

                        <button
                            key={item.path}
                            onClick={() => navigate(item.path)}
                            className={`text-sm font-medium transition
                            ${location.pathname === item.path
                                ? "text-orange-600 border-b-2 border-orange-500 pb-1"
                                : "text-gray-600 hover:text-orange-600"
                            }`}
                        >
                            {item.name}
                        </button>

                    ))}

                </div>

                {/* Buttons */}

                <div className="flex gap-2 items-center">

                    <button
                        onClick={() => navigate(-1)}
                        className="border rounded-lg px-3 py-2 hover:bg-orange-50"
                    >
                        ←
                    </button>

                    <button
                        onClick={() => navigate(1)}
                        className="border rounded-lg px-3 py-2 hover:bg-orange-50"
                    >
                        →
                    </button>

                    <button
                        onClick={() => navigate("/login")}
                        className="border border-orange-500 text-orange-600 px-4 py-2 rounded-lg hover:bg-orange-50"
                    >
                        Login
                    </button>

                    <button
                        onClick={() => navigate("/register")}
                        className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700"
                    >
                        Register
                    </button>

                </div>

            </div>

        </nav>

    );

};

export default Navbar;