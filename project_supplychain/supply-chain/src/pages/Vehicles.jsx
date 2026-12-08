
import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import {
    Truck,
    Plus,
    Search,
    Edit,
    Trash2,
    X
} from "lucide-react";

const Vehicles = () => {

    const [vehicles, setVehicles] = useState(() => {
        return JSON.parse(localStorage.getItem("vehicles")) || [];
    });

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [showForm, setShowForm] = useState(false);
    const [editId, setEditId] = useState(null);

    const [formData, setFormData] = useState({
        vehicleNumber: "",
        vehicleType: "",
        driverName: "",
        capacity: "",
        status: "Available"
    });

    useEffect(() => {
        localStorage.setItem("vehicles", JSON.stringify(vehicles));
    }, [vehicles]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const resetForm = () => {
        setFormData({
            vehicleNumber: "",
            vehicleType: "",
            driverName: "",
            capacity: "",
            status: "Available"
        });

        setEditId(null);
        setShowForm(false);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            !formData.vehicleNumber.trim() ||
            !formData.vehicleType ||
            !formData.driverName.trim() ||
            !formData.capacity
        ) {
            alert("Please fill all fields");
            return;
        }

        const capacity = Number(formData.capacity);

        if (!Number.isFinite(capacity) || capacity <= 0) {
            alert("Please enter a valid vehicle capacity");
            return;
        }

        const duplicateVehicle = vehicles.some(
            (item) =>
                item.vehicleNumber.toLowerCase() ===
                    formData.vehicleNumber.trim().toLowerCase() &&
                item.id !== editId
        );

        if (duplicateVehicle) {
            alert("Vehicle number already exists");
            return;
        }

        if (editId) {
            setVehicles((previous) =>
                previous.map((item) =>
                    item.id === editId
                        ? {
                            ...formData,
                            vehicleNumber: formData.vehicleNumber.trim().toUpperCase(),
                            driverName: formData.driverName.trim(),
                            capacity,
                            id: editId
                        }
                        : item
                )
            );

            alert("Vehicle Updated Successfully");
        } else {
            const newVehicle = {
                ...formData,
                id: Date.now(),
                vehicleNumber: formData.vehicleNumber.trim().toUpperCase(),
                driverName: formData.driverName.trim(),
                capacity
            };

            setVehicles((previous) => [
                ...previous,
                newVehicle
            ]);

            alert("Vehicle Added Successfully");
        }

        resetForm();
    };

    const handleEdit = (item) => {
        setFormData({
            vehicleNumber: item.vehicleNumber,
            vehicleType: item.vehicleType,
            driverName: item.driverName,
            capacity: String(item.capacity),
            status: item.status
        });

        setEditId(item.id);
        setShowForm(true);
    };

    const handleDelete = (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this vehicle?"
        );

        if (confirmDelete) {
            setVehicles((previous) =>
                previous.filter((item) => item.id !== id)
            );
        }
    };

    const filteredVehicles = vehicles.filter((item) => {

        const searchMatch =
            item.vehicleNumber.toLowerCase().includes(search.toLowerCase()) ||
            item.driverName.toLowerCase().includes(search.toLowerCase());

        const statusMatch =
            statusFilter === "All" || item.status === statusFilter;

        return searchMatch && statusMatch;
    });

    const availableVehicles = vehicles.filter(
        (item) => item.status === "Available"
    ).length;

    const onTripVehicles = vehicles.filter(
        (item) => item.status === "On Trip"
    ).length;

    const maintenanceVehicles = vehicles.filter(
        (item) => item.status === "Maintenance"
    ).length;

    return (
        <Layout>

            <div className="space-y-6">

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">
                            Vehicle Management
                        </h1>

                        <p className="text-slate-500 mt-1">
                            Manage vehicles and transportation details
                        </p>
                    </div>

                    <button
                        onClick={() => {
                            resetForm();
                            setShowForm(true);
                        }}
                        className="flex items-center justify-center gap-2 bg-blue-700 text-white px-5 py-3 rounded-lg hover:bg-blue-800"
                    >
                        <Plus size={20} />
                        Add Vehicle
                    </button>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

                    <div className="bg-white p-5 rounded-xl shadow-sm">
                        <p className="text-slate-500">Available Vehicles</p>
                        <h2 className="text-2xl font-bold text-green-600 mt-2">
                            {availableVehicles}
                        </h2>
                    </div>

                    <div className="bg-white p-5 rounded-xl shadow-sm">
                        <p className="text-slate-500">On Trip</p>
                        <h2 className="text-2xl font-bold text-blue-600 mt-2">
                            {onTripVehicles}
                        </h2>
                    </div>

                    <div className="bg-white p-5 rounded-xl shadow-sm">
                        <p className="text-slate-500">Maintenance</p>
                        <h2 className="text-2xl font-bold text-orange-600 mt-2">
                            {maintenanceVehicles}
                        </h2>
                    </div>

                </div>

                {showForm && (

                    <div className="bg-white p-6 rounded-xl shadow-sm">

                        <div className="flex justify-between items-center mb-5">

                            <h2 className="text-xl font-semibold">
                                {editId ? "Update Vehicle" : "Add Vehicle"}
                            </h2>

                            <button onClick={resetForm}>
                                <X size={22} />
                            </button>

                        </div>

                        <form onSubmit={handleSubmit}>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                                <div>
                                    <label className="block mb-2 font-medium">
                                        Vehicle Number
                                    </label>

                                    <input
                                        type="text"
                                        name="vehicleNumber"
                                        value={formData.vehicleNumber}
                                        onChange={handleChange}
                                        placeholder="TN 01 AB 1234"
                                        className="w-full border p-3 rounded-lg"
                                    />
                                </div>

                                <div>
                                    <label className="block mb-2 font-medium">
                                        Vehicle Type
                                    </label>

                                    <select
                                        name="vehicleType"
                                        value={formData.vehicleType}
                                        onChange={handleChange}
                                        className="w-full border p-3 rounded-lg"
                                    >
                                        <option value="">Select Vehicle Type</option>
                                        <option value="Truck">Truck</option>
                                        <option value="Mini Truck">Mini Truck</option>
                                        <option value="Container">Container</option>
                                        <option value="Van">Van</option>
                                        <option value="Pickup">Pickup</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block mb-2 font-medium">
                                        Driver Name
                                    </label>

                                    <input
                                        type="text"
                                        name="driverName"
                                        value={formData.driverName}
                                        onChange={handleChange}
                                        placeholder="Enter driver name"
                                        className="w-full border p-3 rounded-lg"
                                    />
                                </div>

                                <div>
                                    <label className="block mb-2 font-medium">
                                        Capacity (Units)
                                    </label>

                                    <input
                                        type="number"
                                        min="1"
                                        name="capacity"
                                        value={formData.capacity}
                                        onChange={handleChange}
                                        placeholder="Enter capacity"
                                        className="w-full border p-3 rounded-lg"
                                    />
                                </div>

                                <div>
                                    <label className="block mb-2 font-medium">
                                        Vehicle Status
                                    </label>

                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                        className="w-full border p-3 rounded-lg"
                                    >
                                        <option value="Available">Available</option>
                                        <option value="On Trip">On Trip</option>
                                        <option value="Maintenance">Maintenance</option>
                                    </select>
                                </div>

                            </div>

                            <div className="flex gap-3 mt-6">

                                <button
                                    type="submit"
                                    className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800"
                                >
                                    {editId ? "Update Vehicle" : "Save Vehicle"}
                                </button>

                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="bg-slate-200 px-6 py-3 rounded-lg"
                                >
                                    Cancel
                                </button>

                            </div>

                        </form>

                    </div>

                )}

                <div className="bg-white p-5 rounded-xl shadow-sm">

                    <div className="flex flex-col sm:flex-row gap-4 mb-5">

                        <div className="relative flex-1">

                            <Search
                                size={20}
                                className="absolute left-3 top-3 text-slate-400"
                            />

                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search vehicle number or driver..."
                                className="w-full border p-3 pl-10 rounded-lg"
                            />

                        </div>

                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="border p-3 rounded-lg"
                        >
                            <option value="All">All Status</option>
                            <option value="Available">Available</option>
                            <option value="On Trip">On Trip</option>
                            <option value="Maintenance">Maintenance</option>
                        </select>

                    </div>

                    <div className="overflow-x-auto">

                        <table className="w-full text-left">

                            <thead className="bg-slate-100">
                                <tr>
                                    <th className="p-3">Vehicle Number</th>
                                    <th className="p-3">Type</th>
                                    <th className="p-3">Driver</th>
                                    <th className="p-3">Capacity</th>
                                    <th className="p-3">Status</th>
                                    <th className="p-3">Actions</th>
                                </tr>
                            </thead>

                            <tbody>

                                {filteredVehicles.length > 0 ? (

                                    filteredVehicles.map((item) => (

                                        <tr key={item.id} className="border-b">

                                            <td className="p-3 font-medium">
                                                {item.vehicleNumber}
                                            </td>

                                            <td className="p-3">
                                                {item.vehicleType}
                                            </td>

                                            <td className="p-3">
                                                {item.driverName}
                                            </td>

                                            <td className="p-3">
                                                {item.capacity}
                                            </td>

                                            <td className="p-3">
                                                <span className={`px-3 py-1 rounded-full text-sm ${
                                                    item.status === "Available"
                                                        ? "bg-green-100 text-green-700"
                                                        : item.status === "On Trip"
                                                            ? "bg-blue-100 text-blue-700"
                                                            : "bg-orange-100 text-orange-700"
                                                }`}>
                                                    {item.status}
                                                </span>
                                            </td>

                                            <td className="p-3">

                                                <div className="flex gap-3">

                                                    <button
                                                        onClick={() => handleEdit(item)}
                                                        className="text-blue-600"
                                                        title="Edit"
                                                    >
                                                        <Edit size={18} />
                                                    </button>

                                                    <button
                                                        onClick={() => handleDelete(item.id)}
                                                        className="text-red-600"
                                                        title="Delete"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>

                                                </div>

                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>
                                        <td colSpan="6" className="text-center p-8 text-slate-500">
                                            <Truck size={30} className="mx-auto mb-2" />
                                            No vehicles found
                                        </td>
                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </Layout>
    );
};

export default Vehicles;
