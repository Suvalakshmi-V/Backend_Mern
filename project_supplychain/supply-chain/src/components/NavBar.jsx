
import { Bell, UserCircle, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const NavBar = () => {

    const { loggedInUser, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/", { replace: true });
    };

    return (
        <div className="h-16 bg-white shadow-sm flex items-center justify-between px-6">

            <h2 className="text-xl font-semibold text-slate-800">
                Supply Chain Management
            </h2>

            <div className="flex items-center gap-5">

                <div className="flex items-center gap-2">
                    <UserCircle size={28} className="text-blue-600" />

                    <div>
                        <p className="text-sm font-semibold text-slate-800">
                            {loggedInUser?.name}
                        </p>

                        <p className="text-xs text-slate-500 capitalize">
                            {loggedInUser?.role}
                        </p>
                    </div>
                </div>

                <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 bg-red-50 text-red-600 px-3 py-2 rounded-lg hover:bg-red-100 transition"
                >
                    <LogOut size={18} />
                    Logout
                </button>

            </div>
        </div>
    );
};

export default NavBar;
