
import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import {
    Package,
    Warehouse,
    Truck,
    ClipboardList,
    TrendingUp,
    Download
} from "lucide-react";

const Reports = () => {

    const [shipments, setShipments] = useState([]);
    const [warehouses, setWarehouses] = useState([]);
    const [vehicles, setVehicles] = useState([]);
    const [deliveries, setDeliveries] = useState([]);

    const loadReports = () => {
        setShipments(JSON.parse(localStorage.getItem("shipments")) || []);
        setWarehouses(JSON.parse(localStorage.getItem("warehouses")) || []);
        setVehicles(JSON.parse(localStorage.getItem("vehicles")) || []);
        setDeliveries(JSON.parse(localStorage.getItem("deliveries")) || []);
    };

    useEffect(() => {
        loadReports();
    }, []);

    const totalShipments = shipments.length;

    const delivered = shipments.filter(
        (item) => item.status === "Delivered"
    ).length;

    const pending = shipments.filter(
        (item) => item.status === "Pending"
    ).length;

    const delayed = shipments.filter(
        (item) => item.status === "Delayed"
    ).length;

    const inTransit = shipments.filter(
        (item) => item.status === "In Transit"
    ).length;

    const totalCapacity = warehouses.reduce(
        (total, item) => total + Number(item.capacity || 0), 0
    );

    const totalStock = warehouses.reduce(
        (total, item) => total + Number(item.currentStock || 0), 0
    );

    const availableVehicles = vehicles.filter(
        (item) => item.status === "Available"
    ).length;

    const onTripVehicles = vehicles.filter(
        (item) => item.status === "On Trip"
    ).length;

    const maintenanceVehicles = vehicles.filter(
        (item) => item.status === "Maintenance"
    ).length;

    const deliverySuccessRate = deliveries.length
        ? Math.round(
            (deliveries.filter((item) => item.status === "Delivered").length /
                deliveries.length) * 100
        )
        : 0;

    const shipmentReports = [
        { label: "Delivered", count: delivered, color: "bg-green-500" },
        { label: "In Transit", count: inTransit, color: "bg-blue-500" },
        { label: "Pending", count: pending, color: "bg-orange-500" },
        { label: "Delayed", count: delayed, color: "bg-red-500" }
    ];

    const exportReport = () => {

        const reportData = [
            ["SUPPLY CHAIN REPORT"],
            [],
            ["SHIPMENT SUMMARY"],
            ["Total Shipments", totalShipments],
            ["Delivered", delivered],
            ["In Transit", inTransit],
            ["Pending", pending],
            ["Delayed", delayed],
            [],
            ["WAREHOUSE SUMMARY"],
            ["Total Warehouses", warehouses.length],
            ["Total Capacity", totalCapacity],
            ["Current Stock", totalStock],
            ["Available Space", totalCapacity - totalStock],
            [],
            ["VEHICLE SUMMARY"],
            ["Total Vehicles", vehicles.length],
            ["Available", availableVehicles],
            ["On Trip", onTripVehicles],
            ["Maintenance", maintenanceVehicles],
            [],
            ["DELIVERY SUMMARY"],
            ["Total Deliveries", deliveries.length],
            ["Delivery Success Rate", `${deliverySuccessRate}%`]
        ];

        const csvContent = reportData
            .map((row) =>
                row.map((value) =>
                    `"${String(value ?? "").replace(/"/g, '""')}"`
                ).join(",")
            )
            .join("\n");

        const blob = new Blob([csvContent], {
            type: "text/csv;charset=utf-8;"
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "supply-chain-report.csv";
        link.click();

        URL.revokeObjectURL(url);
    };

    const statCards = [
        {
            title: "Total Shipments",
            value: totalShipments,
            icon: Package,
            color: "text-blue-600",
            bg: "bg-blue-100"
        },
        {
            title: "Total Warehouses",
            value: warehouses.length,
            icon: Warehouse,
            color: "text-purple-600",
            bg: "bg-purple-100"
        },
        {
            title: "Total Vehicles",
            value: vehicles.length,
            icon: Truck,
            color: "text-orange-600",
            bg: "bg-orange-100"
        },
        {
            title: "Total Deliveries",
            value: deliveries.length,
            icon: ClipboardList,
            color: "text-green-600",
            bg: "bg-green-100"
        }
    ];

    return (
        <Layout>

            <div className="space-y-6">

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">
                            Reports & Analytics
                        </h1>

                        <p className="text-slate-500 mt-1">
                            Monitor your supply chain performance
                        </p>
                    </div>

                    <button
                        onClick={() => {
                            loadReports();
                            exportReport();
                        }}
                        className="flex items-center gap-2 bg-blue-700 text-white px-5 py-3 rounded-lg hover:bg-blue-800"
                    >
                        <Download size={20} />
                        Export CSV
                    </button>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

                    {statCards.map((item) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={item.title}
                                className="bg-white p-5 rounded-xl shadow-sm flex items-center justify-between"
                            >
                                <div>
                                    <p className="text-slate-500">
                                        {item.title}
                                    </p>

                                    <h2 className="text-3xl font-bold mt-2">
                                        {item.value}
                                    </h2>
                                </div>

                                <div className={`${item.bg} ${item.color} p-4 rounded-xl`}>
                                    <Icon size={26} />
                                </div>
                            </div>
                        );
                    })}

                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                    <div className="bg-white p-6 rounded-xl shadow-sm">

                        <h2 className="text-lg font-semibold mb-6">
                            Shipment Status Overview
                        </h2>

                        <div className="space-y-5">

                            {shipmentReports.map((item) => {

                                const percentage = totalShipments
                                    ? (item.count / totalShipments) * 100
                                    : 0;

                                return (
                                    <div key={item.label}>

                                        <div className="flex justify-between mb-2">
                                            <span className="text-slate-600">
                                                {item.label}
                                            </span>

                                            <span className="font-semibold">
                                                {item.count}
                                            </span>
                                        </div>

                                        <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">

                                            <div
                                                className={`${item.color} h-full rounded-full`}
                                                style={{ width: `${percentage}%` }}
                                            />

                                        </div>

                                        <p className="text-xs text-slate-400 mt-1">
                                            {Math.round(percentage)}%
                                        </p>

                                    </div>
                                );
                            })}

                        </div>

                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm">

                        <h2 className="text-lg font-semibold mb-6">
                            Warehouse Inventory Report
                        </h2>

                        <div className="grid grid-cols-2 gap-4">

                            <div className="bg-blue-50 p-5 rounded-xl">
                                <p className="text-slate-500 text-sm">
                                    Total Capacity
                                </p>

                                <h2 className="text-2xl font-bold text-blue-700 mt-2">
                                    {totalCapacity}
                                </h2>
                            </div>

                            <div className="bg-green-50 p-5 rounded-xl">
                                <p className="text-slate-500 text-sm">
                                    Current Stock
                                </p>

                                <h2 className="text-2xl font-bold text-green-700 mt-2">
                                    {totalStock}
                                </h2>
                            </div>

                            <div className="bg-orange-50 p-5 rounded-xl">
                                <p className="text-slate-500 text-sm">
                                    Available Space
                                </p>

                                <h2 className="text-2xl font-bold text-orange-700 mt-2">
                                    {totalCapacity - totalStock}
                                </h2>
                            </div>

                            <div className="bg-purple-50 p-5 rounded-xl">
                                <p className="text-slate-500 text-sm">
                                    Warehouses
                                </p>

                                <h2 className="text-2xl font-bold text-purple-700 mt-2">
                                    {warehouses.length}
                                </h2>
                            </div>

                        </div>

                        <div className="mt-6">
                            <div className="flex justify-between mb-2">
                                <span className="text-sm text-slate-500">
                                    Storage Utilization
                                </span>

                                <span className="font-semibold">
                                    {totalCapacity
                                        ? Math.round((totalStock / totalCapacity) * 100)
                                        : 0}%
                                </span>
                            </div>

                            <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-blue-600 rounded-full"
                                    style={{
                                        width: `${totalCapacity
                                            ? Math.min((totalStock / totalCapacity) * 100, 100)
                                            : 0}%`
                                    }}
                                />
                            </div>
                        </div>

                    </div>

                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                    <div className="bg-white p-6 rounded-xl shadow-sm">

                        <h2 className="text-lg font-semibold mb-5">
                            Vehicle Performance
                        </h2>

                        <div className="space-y-4">

                            <div className="flex justify-between border-b pb-3">
                                <span className="text-slate-600">Total Vehicles</span>
                                <span className="font-bold">{vehicles.length}</span>
                            </div>

                            <div className="flex justify-between border-b pb-3">
                                <span className="text-green-600">Available</span>
                                <span className="font-bold">{availableVehicles}</span>
                            </div>

                            <div className="flex justify-between border-b pb-3">
                                <span className="text-blue-600">On Trip</span>
                                <span className="font-bold">{onTripVehicles}</span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-orange-600">Maintenance</span>
                                <span className="font-bold">{maintenanceVehicles}</span>
                            </div>

                        </div>

                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm">

                        <h2 className="text-lg font-semibold mb-5">
                            Delivery Performance
                        </h2>

                        <div className="flex items-center gap-5">

                            <div className="bg-green-100 text-green-700 p-5 rounded-xl">
                                <TrendingUp size={32} />
                            </div>

                            <div>
                                <p className="text-slate-500">
                                    Delivery Success Rate
                                </p>

                                <h2 className="text-4xl font-bold text-green-600 mt-1">
                                    {deliverySuccessRate}%
                                </h2>
                            </div>

                        </div>

                        <div className="mt-6">
                            <div className="flex justify-between mb-2">
                                <span className="text-sm text-slate-500">
                                    Successful Deliveries
                                </span>

                                <span className="font-semibold">
                                    {deliveries.filter(
                                        (item) => item.status === "Delivered"
                                    ).length} / {deliveries.length}
                                </span>
                            </div>

                            <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-green-500 rounded-full"
                                    style={{
                                        width: `${deliverySuccessRate}%`
                                    }}
                                />
                            </div>
                        </div>

                    </div>

                </div>

            </div>

        </Layout>
    );
};

export default Reports;
