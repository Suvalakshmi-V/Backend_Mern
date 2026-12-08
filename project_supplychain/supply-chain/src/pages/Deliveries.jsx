
import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import {
    ClipboardList,
    Plus,
    Search,
    Edit,
    Trash2,
    X
} from "lucide-react";

const Deliveries = () => {

    const [deliveries, setDeliveries] = useState(() => {
        return JSON.parse(localStorage.getItem("deliveries")) || [];
    });

    const [shipments, setShipments] = useState(() => {
        return JSON.parse(localStorage.getItem("shipments")) || [];
    });

    const [vehicles, setVehicles] = useState(() => {
        return JSON.parse(localStorage.getItem("vehicles")) || [];
    });

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [showForm, setShowForm] = useState(false);
    const [editId, setEditId] = useState(null);

    const [formData, setFormData] = useState({
        trackingId: "",
        customerName: "",
        address: "",
        driverName: "",
        vehicleNumber: "",
        deliveryDate: "",
        status: "Pending"
    });

    useEffect(() => {
        localStorage.setItem("deliveries", JSON.stringify(deliveries));
    }, [deliveries]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const resetForm = () => {
        setFormData({
            trackingId: "",
            customerName: "",
            address: "",
            driverName: "",
            vehicleNumber: "",
            deliveryDate: "",
            status: "Pending"
        });

        setEditId(null);
        setShowForm(false);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            !formData.trackingId.trim() ||
            !formData.customerName.trim() ||
            !formData.address.trim() ||
            !formData.driverName.trim() ||
            !formData.vehicleNumber ||
            !formData.deliveryDate
        ) {
            alert("Please fill all fields");
            return;
        }

        const linkedShipment = shipments.find(
            (item) =>
                item.trackingId.toLowerCase() ===
                formData.trackingId.trim().toLowerCase()
        );

        if (!linkedShipment) {
            alert("Tracking ID not found in Shipments. Add the shipment first.");
            return;
        }

        const linkedVehicle = vehicles.find(
            (item) => item.vehicleNumber === formData.vehicleNumber
        );

        if (!linkedVehicle) {
            alert("Please select a valid vehicle");
            return;
        }

        const duplicateDelivery = deliveries.some(
            (item) =>
                item.trackingId.toLowerCase() ===
                    formData.trackingId.trim().toLowerCase() &&
                item.id !== editId
        );

        if (duplicateDelivery) {
            alert("Delivery already exists for this Tracking ID");
            return;
        }

        const updatedDelivery = {
            ...formData,
            trackingId: formData.trackingId.trim(),
            customerName: formData.customerName.trim(),
            address: formData.address.trim(),
            id: editId || Date.now()
        };

        if (editId) {
            setDeliveries((previous) =>
                previous.map((item) =>
                    item.id === editId ? updatedDelivery : item
                )
            );

            alert("Delivery Updated Successfully");
        } else {
            setDeliveries((previous) => [
                ...previous,
                updatedDelivery
            ]);

            alert("Delivery Added Successfully");
        }

        const shipmentStatus =
            formData.status === "Delivered"
                ? "Delivered"
                : formData.status === "Failed"
                    ? "Delayed"
                    : "In Transit";

        const updatedShipments = shipments.map((item) =>
            item.trackingId.toLowerCase() ===
            formData.trackingId.trim().toLowerCase()
                ? { ...item, status: shipmentStatus }
                : item
        );

        setShipments(updatedShipments);
        localStorage.setItem("shipments", JSON.stringify(updatedShipments));

        resetForm();
    };

    const handleEdit = (item) => {
        setFormData({
            trackingId: item.trackingId,
            customerName: item.customerName,
            address: item.address,
            driverName: item.driverName,
            vehicleNumber: item.vehicleNumber,
            deliveryDate: item.deliveryDate,
            status: item.status
        });

        setEditId(item.id);
        setShowForm(true);
    };

    const handleDelete = (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this delivery?"
        );

        if (confirmDelete) {
            setDeliveries((previous) =>
                previous.filter((item) => item.id !== id)
            );
        }
    };

    const filteredDeliveries = deliveries.filter((item) => {

        const searchMatch =
            item.trackingId.toLowerCase().includes(search.toLowerCase()) ||
            item.customerName.toLowerCase().includes(search.toLowerCase()) ||
            item.driverName.toLowerCase().includes(search.toLowerCase());

        const statusMatch =
            statusFilter === "All" || item.status === statusFilter;

        return searchMatch && statusMatch;
    });

    const pendingCount = deliveries.filter(
        (item) => item.status === "Pending"
    ).length;

    const outForDeliveryCount = deliveries.filter(
        (item) => item.status === "Out for Delivery"
    ).length;

    const deliveredCount = deliveries.filter(
        (item) => item.status === "Delivered"
    ).length;

    const failedCount = deliveries.filter(
        (item) => item.status === "Failed"
    ).length;

    return (
        <Layout>

            <div className="space-y-6">

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">
                            Delivery Management
                        </h1>

                        <p className="text-slate-500 mt-1">
                            Track and manage customer deliveries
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
                        Add Delivery
                    </button>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

                    <div className="bg-white p-5 rounded-xl shadow-sm">
                        <p className="text-slate-500">Pending</p>
                        <h2 className="text-2xl font-bold text-orange-600 mt-2">
                            {pendingCount}
                        </h2>
                    </div>

                    <div className="bg-white p-5 rounded-xl shadow-sm">
                        <p className="text-slate-500">Out for Delivery</p>
                        <h2 className="text-2xl font-bold text-blue-600 mt-2">
                            {outForDeliveryCount}
                        </h2>
                    </div>

                    <div className="bg-white p-5 rounded-xl shadow-sm">
                        <p className="text-slate-500">Delivered</p>
                        <h2 className="text-2xl font-bold text-green-600 mt-2">
                            {deliveredCount}
                        </h2>
                    </div>

                    <div className="bg-white p-5 rounded-xl shadow-sm">
                        <p className="text-slate-500">Failed</p>
                        <h2 className="text-2xl font-bold text-red-600 mt-2">
                            {failedCount}
                        </h2>
                    </div>

                </div>

                {showForm && (

                    <div className="bg-white p-6 rounded-xl shadow-sm">

                        <div className="flex justify-between items-center mb-5">

                            <h2 className="text-xl font-semibold">
                                {editId ? "Update Delivery" : "Add Delivery"}
                            </h2>

                            <button onClick={resetForm}>
                                <X size={22} />
                            </button>

                        </div>

                        <form onSubmit={handleSubmit}>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                                <div>
                                    <label className="block mb-2 font-medium">
                                        Shipment Tracking ID
                                    </label>

                                    <select
                                        name="trackingId"
                                        value={formData.trackingId}
                                        onChange={handleChange}
                                        className="w-full border p-3 rounded-lg"
                                    >
                                        <option value="">Select Shipment</option>

                                        {shipments.map((item) => (
                                            <option
                                                key={item.id}
                                                value={item.trackingId}
                                            >
                                                {item.trackingId}
                                            </option>
                                        ))}

                                    </select>
                                </div>

                                <div>
                                    <label className="block mb-2 font-medium">
                                        Customer Name
                                    </label>

                                    <input
                                        type="text"
                                        name="customerName"
                                        value={formData.customerName}
                                        onChange={handleChange}
                                        placeholder="Enter customer name"
                                        className="w-full border p-3 rounded-lg"
                                    />
                                </div>

                                <div>
                                    <label className="block mb-2 font-medium">
                                        Delivery Address
                                    </label>

                                    <input
                                        type="text"
                                        name="address"
                                        value={formData.address}
                                        onChange={handleChange}
                                        placeholder="Enter delivery address"
                                        className="w-full border p-3 rounded-lg"
                                    />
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
                                        Vehicle Number
                                    </label>

                                    <select
                                        name="vehicleNumber"
                                        value={formData.vehicleNumber}
                                        onChange={handleChange}
                                        className="w-full border p-3 rounded-lg"
                                    >
                                        <option value="">Select Vehicle</option>

                                        {vehicles.map((item) => (
                                            <option
                                                key={item.id}
                                                value={item.vehicleNumber}
                                            >
                                                {item.vehicleNumber}
                                            </option>
                                        ))}

                                    </select>
                                </div>

                                <div>
                                    <label className="block mb-2 font-medium">
                                        Delivery Date
                                    </label>

                                    <input
                                        type="date"
                                        name="deliveryDate"
                                        value={formData.deliveryDate}
                                        onChange={handleChange}
                                        className="w-full border p-3 rounded-lg"
                                    />
                                </div>

                                <div>
                                    <label className="block mb-2 font-medium">
                                        Delivery Status
                                    </label>

                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                        className="w-full border p-3 rounded-lg"
                                    >
                                        <option value="Pending">Pending</option>
                                        <option value="Out for Delivery">Out for Delivery</option>
                                        <option value="Delivered">Delivered</option>
                                        <option value="Failed">Failed</option>
                                    </select>
                                </div>

                            </div>

                            <div className="flex gap-3 mt-6">

                                <button
                                    type="submit"
                                    className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800"
                                >
                                    {editId ? "Update Delivery" : "Save Delivery"}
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
                                placeholder="Search tracking ID, customer or driver..."
                                className="w-full border p-3 pl-10 rounded-lg"
                            />

                        </div>

                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="border p-3 rounded-lg"
                        >
                            <option value="All">All Status</option>
                            <option value="Pending">Pending</option>
                            <option value="Out for Delivery">Out for Delivery</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Failed">Failed</option>
                        </select>

                    </div>

                    <div className="overflow-x-auto">

                        <table className="w-full text-left">

                            <thead className="bg-slate-100">
                                <tr>
                                    <th className="p-3">Tracking ID</th>
                                    <th className="p-3">Customer</th>
                                    <th className="p-3">Driver</th>
                                    <th className="p-3">Vehicle</th>
                                    <th className="p-3">Delivery Date</th>
                                    <th className="p-3">Status</th>
                                    <th className="p-3">Actions</th>
                                </tr>
                            </thead>

                            <tbody>

                                {filteredDeliveries.length > 0 ? (

                                    filteredDeliveries.map((item) => (

                                        <tr key={item.id} className="border-b">

                                            <td className="p-3 font-medium">
                                                {item.trackingId}
                                            </td>

                                            <td className="p-3">
                                                {item.customerName}
                                            </td>

                                            <td className="p-3">
                                                {item.driverName}
                                            </td>

                                            <td className="p-3">
                                                {item.vehicleNumber}
                                            </td>

                                            <td className="p-3">
                                                {item.deliveryDate}
                                            </td>

                                            <td className="p-3">
                                                <span className={`px-3 py-1 rounded-full text-sm ${
                                                    item.status === "Delivered"
                                                        ? "bg-green-100 text-green-700"
                                                        : item.status === "Failed"
                                                            ? "bg-red-100 text-red-700"
                                                            : item.status === "Out for Delivery"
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
                                        <td colSpan="7" className="text-center p-8 text-slate-500">
                                            <ClipboardList size={30} className="mx-auto mb-2" />
                                            No deliveries found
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

export default Deliveries;
