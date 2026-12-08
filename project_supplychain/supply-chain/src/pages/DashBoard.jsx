
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import {
    Package,
    Warehouse,
    Truck,
    Clock,
    ClipboardCheck
} from "lucide-react";

const Dashboard = () => {

    const { loggedInUser } = useAuth();

    const [dashboardData, setDashboardData] = useState({
        shipments: [],
        warehouses: [],
        vehicles: [],
        deliveries: []
    });

    useEffect(() => {

        const loadDashboardData = () => {

            setDashboardData({
                shipments: JSON.parse(localStorage.getItem("shipments")) || [],
                warehouses: JSON.parse(localStorage.getItem("warehouses")) || [],
                vehicles: JSON.parse(localStorage.getItem("vehicles")) || [],
                deliveries: JSON.parse(localStorage.getItem("deliveries")) || []
            });
        };

        loadDashboardData();

        window.addEventListener("storage", loadDashboardData);
        window.addEventListener("focus", loadDashboardData);

        return () => {
            window.removeEventListener("storage", loadDashboardData);
            window.removeEventListener("focus", loadDashboardData);
        };

    }, []);

    const {
        shipments,
        warehouses,
        vehicles,
        deliveries
    } = dashboardData;

    const totalShipments = shipments.length;

    const pendingShipments = shipments.filter(
        (item) => item.status === "Pending"
    ).length;

    const inTransitShipments = shipments.filter(
        (item) => item.status === "In Transit"
    ).length;

    const deliveredShipments = shipments.filter(
        (item) => item.status === "Delivered"
    ).length;

    const dashboardCards = [
        {
            title: "Total Shipments",
            value: totalShipments,
            icon: Package,
            color: "text-blue-600",
            bg: "bg-blue-100"
        },
        {
            title: "Pending Shipments",
            value: pendingShipments,
            icon: Clock,
            color: "text-orange-600",
            bg: "bg-orange-100"
        },
        {
            title: "In Transit",
            value: inTransitShipments,
            icon: Truck,
            color: "text-purple-600",
            bg: "bg-purple-100"
        },
        {
            title: "Delivered",
            value: deliveredShipments,
            icon: ClipboardCheck,
            color: "text-green-600",
            bg: "bg-green-100"
        },
        {
            title: "Warehouses",
            value: warehouses.length,
            icon: Warehouse,
            color: "text-indigo-600",
            bg: "bg-indigo-100"
        },
        {
            title: "Vehicles",
            value: vehicles.length,
            icon: Truck,
            color: "text-cyan-600",
            bg: "bg-cyan-100"
        },
        {
            title: "Total Deliveries",
            value: deliveries.length,
            icon: ClipboardCheck,
            color: "text-emerald-600",
            bg: "bg-emerald-100"
        }
    ];

    if (!loggedInUser) return null;

    return (
        <Layout>

            <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-800">
                    Dashboard Overview
                </h1>

                <p className="text-gray-500 mt-1">
                    Welcome back, {loggedInUser.name}
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

                {dashboardCards.map((card) => {

                    const Icon = card.icon;

                    return (
                        <div
                            key={card.title}
                            className="bg-white p-6 rounded-xl shadow-sm flex items-center justify-between"
                        >

                            <div>
                                <p className="text-gray-500 text-sm">
                                    {card.title}
                                </p>

                                <h2 className="text-3xl font-bold mt-3">
                                    {card.value}
                                </h2>
                            </div>

                            <div className={`p-4 rounded-xl ${card.bg}`}>
                                <Icon size={25} className={card.color} />
                            </div>

                        </div>
                    );
                })}

            </div>

        </Layout>
    );
};

export default Dashboard;
