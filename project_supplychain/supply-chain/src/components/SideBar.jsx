
import {
    LayoutDashboard,
    Package,
    Warehouse,
    Truck,
    ClipboardList,
    BarChart3,
    Settings
} from "lucide-react";

import { NavLink } from "react-router-dom";

const Sidebar = () => {

    const menuItems = [
        { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
        { name: "Shipments", path: "/shipments", icon: Package },
        { name: "Warehouse", path: "/warehouse", icon: Warehouse },
        { name: "Vehicles", path: "/vehicles", icon: Truck },
        { name: "Deliveries", path: "/deliveries", icon: ClipboardList },
        { name: "Reports", path: "/reports", icon: BarChart3 },
        { name: "Settings", path: "/settings", icon: Settings }
    ];

    return (
        <div className="w-full lg:w-64 lg:min-h-screen shrink-0 bg-slate-900 text-white p-4 lg:p-5">

            <h2 className="text-xl font-bold mb-4 lg:mb-8">
                Supply Chain
            </h2>

            <nav className="flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0">

                {menuItems.map((item) => {

                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-2 lg:gap-3 p-3 rounded-lg transition whitespace-nowrap shrink-0 ${
                                    isActive
                                        ? "bg-blue-600 text-white"
                                        : "text-slate-300 hover:bg-slate-800"
                                }`
                            }
                        >
                            <Icon size={20} />
                            {item.name}
                        </NavLink>
                    );
                })}

            </nav>
        </div>
    );
};

export default Sidebar;
