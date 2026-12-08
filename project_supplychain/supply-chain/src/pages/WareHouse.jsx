
import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import {
    Warehouse as WarehouseIcon,
    Plus,
    Search,
    Edit,
    Trash2,
    X
} from "lucide-react";

const Warehouse = () => {

    const [warehouses, setWarehouses] = useState(() => {
        return JSON.parse(localStorage.getItem("warehouses")) || [];
    });

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [showForm, setShowForm] = useState(false);
    const [editId, setEditId] = useState(null);

    const [formData, setFormData] = useState({
        warehouseName: "",
        location: "",
        manager: "",
        capacity: "",
        currentStock: "",
        status: "Active"
    });

    useEffect(() => {
        localStorage.setItem("warehouses", JSON.stringify(warehouses));
    }, [warehouses]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const capacity = Number(formData.capacity);
        const currentStock = Number(formData.currentStock);

        if (
            !formData.warehouseName.trim() ||
            !formData.location.trim() ||
            !formData.manager.trim() ||
            !formData.capacity ||
            !formData.currentStock
        ) {
            alert("Please fill all fields");
            return;
        }

        if (
            !Number.isFinite(capacity) ||
            !Number.isFinite(currentStock) ||
            capacity <= 0 ||
            currentStock < 0 ||
            currentStock > capacity
        ) {
            alert("Enter valid capacity and stock values");
            return;
        }

        if (editId) {
            setWarehouses((previous) =>
                previous.map((item) =>
                    item.id === editId
                        ? {
                            ...formData,
                            capacity,
                            currentStock,
                            id: editId
                        }
                        : item
                )
            );

            alert("Warehouse Updated Successfully");
        } else {
            const newWarehouse = {
                ...formData,
                id: Date.now(),
                capacity,
                currentStock
            };

            setWarehouses((previous) => [
                ...previous,
                newWarehouse
            ]);

            alert("Warehouse Added Successfully");
        }

        resetForm();
    };

    const resetForm = () => {
        setFormData({
            warehouseName: "",
            location: "",
            manager: "",
            capacity: "",
            currentStock: "",
            status: "Active"
        });

        setEditId(null);
        setShowForm(false);
    };

    const handleEdit = (item) => {
        setFormData({
            warehouseName: item.warehouseName,
            location: item.location,
            manager: item.manager,
            capacity: String(item.capacity),
            currentStock: String(item.currentStock),
            status: item.status
        });

        setEditId(item.id);
        setShowForm(true);
    };

    const handleDelete = (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this warehouse?"
        );

        if (confirmDelete) {
            setWarehouses((previous) =>
                previous.filter((item) => item.id !== id)
            );
        }
    };

    const filteredWarehouses = warehouses.filter((item) => {
        const searchMatch =
            item.warehouseName.toLowerCase().includes(search.toLowerCase()) ||
            item.location.toLowerCase().includes(search.toLowerCase()) ||
            item.manager.toLowerCase().includes(search.toLowerCase());

        const statusMatch =
            statusFilter === "All" || item.status === statusFilter;

        return searchMatch && statusMatch;
    });

    const totalCapacity = warehouses.reduce(
        (total, item) => total + item.capacity, 0
    );

    const totalStock = warehouses.reduce(
        (total, item) => total + item.currentStock, 0
    );

    const availableSpace = totalCapacity - totalStock;

    return (
        <Layout>

            <div className="space-y-6">

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">
                            Warehouse Management
                        </h1>

                        <p className="text-slate-500 mt-1">
                            Manage warehouse locations and inventory capacity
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
                        Add Warehouse
                    </button>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

                    <div className="bg-white p-5 rounded-xl shadow-sm">
                        <p className="text-slate-500">Total Warehouses</p>
                        <h2 className="text-2xl font-bold mt-2">
                            {warehouses.length}
                        </h2>
                    </div>

                    <div className="bg-white p-5 rounded-xl shadow-sm">
                        <p className="text-slate-500">Total Capacity</p>
                        <h2 className="text-2xl font-bold mt-2">
                            {totalCapacity}
                        </h2>
                    </div>

                    <div className="bg-white p-5 rounded-xl shadow-sm">
                        <p className="text-slate-500">Available Space</p>
                        <h2 className="text-2xl font-bold mt-2 text-green-600">
                            {availableSpace}
                        </h2>
                    </div>

                </div>

                {showForm && (

                    <div className="bg-white p-6 rounded-xl shadow-sm">

                        <div className="flex justify-between items-center mb-5">

                            <h2 className="text-xl font-semibold">
                                {editId ? "Update Warehouse" : "Add Warehouse"}
                            </h2>

                            <button onClick={resetForm}>
                                <X size={22} />
                            </button>

                        </div>

                        <form onSubmit={handleSubmit}>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                                <div>
                                    <label className="block mb-2 font-medium">
                                        Warehouse Name
                                    </label>

                                    <input
                                        type="text"
                                        name="warehouseName"
                                        value={formData.warehouseName}
                                        onChange={handleChange}
                                        placeholder="Enter warehouse name"
                                        className="w-full border p-3 rounded-lg"
                                    />
                                </div>

                                <div>
                                    <label className="block mb-2 font-medium">
                                        Location
                                    </label>

                                    <input
                                        type="text"
                                        name="location"
                                        value={formData.location}
                                        onChange={handleChange}
                                        placeholder="Enter location"
                                        className="w-full border p-3 rounded-lg"
                                    />
                                </div>

                                <div>
                                    <label className="block mb-2 font-medium">
                                        Warehouse Manager
                                    </label>

                                    <input
                                        type="text"
                                        name="manager"
                                        value={formData.manager}
                                        onChange={handleChange}
                                        placeholder="Enter manager name"
                                        className="w-full border p-3 rounded-lg"
                                    />
                                </div>

                                <div>
                                    <label className="block mb-2 font-medium">
                                        Total Capacity
                                    </label>

                                    <input
                                        type="number"
                                        min="1"
                                        name="capacity"
                                        value={formData.capacity}
                                        onChange={handleChange}
                                        placeholder="Enter total capacity"
                                        className="w-full border p-3 rounded-lg"
                                    />
                                </div>

                                <div>
                                    <label className="block mb-2 font-medium">
                                        Current Stock
                                    </label>

                                    <input
                                        type="number"
                                        min="0"
                                        name="currentStock"
                                        value={formData.currentStock}
                                        onChange={handleChange}
                                        placeholder="Enter current stock"
                                        className="w-full border p-3 rounded-lg"
                                    />
                                </div>

                                <div>
                                    <label className="block mb-2 font-medium">
                                        Status
                                    </label>

                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                        className="w-full border p-3 rounded-lg"
                                    >
                                        <option value="Active">Active</option>
                                        <option value="Inactive">Inactive</option>
                                    </select>
                                </div>

                            </div>

                            <div className="flex gap-3 mt-6">

                                <button
                                    type="submit"
                                    className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800"
                                >
                                    {editId ? "Update Warehouse" : "Save Warehouse"}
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
                                placeholder="Search warehouse..."
                                className="w-full border p-3 pl-10 rounded-lg"
                            />

                        </div>

                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="border p-3 rounded-lg"
                        >
                            <option value="All">All Status</option>
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                        </select>

                    </div>

                    <div className="overflow-x-auto">

                        <table className="w-full text-left">

                            <thead className="bg-slate-100">
                                <tr>
                                    <th className="p-3">Warehouse</th>
                                    <th className="p-3">Location</th>
                                    <th className="p-3">Manager</th>
                                    <th className="p-3">Capacity</th>
                                    <th className="p-3">Current Stock</th>
                                    <th className="p-3">Status</th>
                                    <th className="p-3">Actions</th>
                                </tr>
                            </thead>

                            <tbody>

                                {filteredWarehouses.length > 0 ? (

                                    filteredWarehouses.map((item) => (

                                        <tr key={item.id} className="border-b">

                                            <td className="p-3 font-medium">
                                                {item.warehouseName}
                                            </td>

                                            <td className="p-3">
                                                {item.location}
                                            </td>

                                            <td className="p-3">
                                                {item.manager}
                                            </td>

                                            <td className="p-3">
                                                {item.capacity}
                                            </td>

                                            <td className="p-3">
                                                {item.currentStock}
                                            </td>

                                            <td className="p-3">
                                                <span className={`px-3 py-1 rounded-full text-sm ${
                                                    item.status === "Active"
                                                        ? "bg-green-100 text-green-700"
                                                        : "bg-red-100 text-red-700"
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
                                        <td colSpan="7" className="text-center p-8 text-slate-500">
                                            <WarehouseIcon size={30} className="mx-auto mb-2" />
                                            No warehouses found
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

export default Warehouse;
