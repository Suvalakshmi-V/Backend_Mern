
import { useEffect, useState } from "react";
import { Search, Plus, Trash2, Edit } from "lucide-react";
import Layout from "../components/Layout";

const Shipments = () => {

    const [shipments, setShipments] = useState(() => {
        return JSON.parse(localStorage.getItem("shipments")) || [];
    });

    const [search, setSearch] = useState("");
    const [filterStatus, setFilterStatus] = useState("All");
    const [showForm, setShowForm] = useState(false);
    const [editId, setEditId] = useState(null);

    const [formData, setFormData] = useState({
        trackingId: "",
        origin: "",
        destination: "",
        status: "Pending",
        expectedDate: ""
    });

    useEffect(() => {
        localStorage.setItem("shipments", JSON.stringify(shipments));
    }, [shipments]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const resetForm = () => {
        setFormData({
            trackingId: "",
            origin: "",
            destination: "",
            status: "Pending",
            expectedDate: ""
        });

        setEditId(null);
        setShowForm(false);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const duplicate = shipments.find(
            (item) =>
                item.trackingId.toLowerCase() === formData.trackingId.trim().toLowerCase() &&
                item.id !== editId
        );

        if (duplicate) {
            alert("Tracking ID already exists");
            return;
        }

        const shipmentData = {
            ...formData,
            trackingId: formData.trackingId.trim(),
            origin: formData.origin.trim(),
            destination: formData.destination.trim()
        };

        if (editId) {
            const updatedShipments = shipments.map((item) =>
                item.id === editId
                    ? { ...shipmentData, id: editId }
                    : item
            );

            setShipments(updatedShipments);
        } else {
            const newShipment = {
                ...shipmentData,
                id: Date.now()
            };

            setShipments([...shipments, newShipment]);
        }

        resetForm();
    };

    const handleEdit = (shipment) => {
        setFormData({
            trackingId: shipment.trackingId,
            origin: shipment.origin,
            destination: shipment.destination,
            status: shipment.status,
            expectedDate: shipment.expectedDate
        });

        setEditId(shipment.id);
        setShowForm(true);
    };

    const handleDelete = (id) => {
        const confirmDelete = window.confirm("Delete this shipment?");

        if (confirmDelete) {
            setShipments(shipments.filter((item) => item.id !== id));
        }
    };

    const filteredShipments = shipments.filter((item) => {

        const matchesSearch =
            item.trackingId.toLowerCase().includes(search.toLowerCase()) ||
            item.origin.toLowerCase().includes(search.toLowerCase()) ||
            item.destination.toLowerCase().includes(search.toLowerCase());

        const matchesStatus =
            filterStatus === "All" || item.status === filterStatus;

        return matchesSearch && matchesStatus;
    });

    return (
        <Layout>

            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">

                <div>
                    <h1 className="text-2xl font-bold text-slate-800">
                        Shipments Management
                    </h1>

                    <p className="text-gray-500 mt-1">
                        Manage and track your shipments
                    </p>
                </div>

                <button
                    onClick={() => {
                        if (showForm) {
                            resetForm();
                        } else {
                            setEditId(null);
                            setShowForm(true);
                        }
                    }}
                    className="flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                    <Plus size={18} />
                    Add Shipment
                </button>

            </div>

            {showForm && (

                <form
                    onSubmit={handleSubmit}
                    className="bg-white p-6 rounded-xl shadow-sm mb-6 grid grid-cols-1 md:grid-cols-2 gap-4"
                >

                    <input
                        name="trackingId"
                        value={formData.trackingId}
                        onChange={handleChange}
                        placeholder="Tracking ID"
                        required
                        className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <input
                        name="origin"
                        value={formData.origin}
                        onChange={handleChange}
                        placeholder="Origin"
                        required
                        className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <input
                        name="destination"
                        value={formData.destination}
                        onChange={handleChange}
                        placeholder="Destination"
                        required
                        className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="Pending">Pending</option>
                        <option value="In Transit">In Transit</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Delayed">Delayed</option>
                    </select>

                    <input
                        type="date"
                        name="expectedDate"
                        value={formData.expectedDate}
                        onChange={handleChange}
                        required
                        className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <div className="flex gap-3">
                        <button
                            type="submit"
                            className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
                        >
                            {editId ? "Update Shipment" : "Save Shipment"}
                        </button>

                        <button
                            type="button"
                            onClick={resetForm}
                            className="bg-gray-200 px-5 py-3 rounded-lg hover:bg-gray-300"
                        >
                            Cancel
                        </button>
                    </div>

                </form>
            )}

            <div className="bg-white p-4 rounded-xl shadow-sm mb-6 flex flex-col md:flex-row gap-4">

                <div className="flex items-center border rounded-lg px-3 flex-1">
                    <Search size={20} className="text-gray-400" />

                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search tracking ID, origin or destination"
                        className="p-3 w-full outline-none"
                    />
                </div>

                <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="border rounded-lg p-3"
                >
                    <option value="All">All Status</option>
                    <option value="Pending">Pending</option>
                    <option value="In Transit">In Transit</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Delayed">Delayed</option>
                </select>

            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-x-auto">

                <table className="w-full text-left">

                    <thead className="bg-slate-50 text-slate-600">
                        <tr>
                            <th className="p-4">Tracking ID</th>
                            <th className="p-4">Origin</th>
                            <th className="p-4">Destination</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">Expected Date</th>
                            <th className="p-4">Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {filteredShipments.length > 0 ? (

                            filteredShipments.map((item) => (

                                <tr key={item.id} className="border-t hover:bg-slate-50">

                                    <td className="p-4 font-medium">{item.trackingId}</td>
                                    <td className="p-4">{item.origin}</td>
                                    <td className="p-4">{item.destination}</td>

                                    <td className="p-4">
                                        <span className="px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-700">
                                            {item.status}
                                        </span>
                                    </td>

                                    <td className="p-4">{item.expectedDate}</td>

                                    <td className="p-4">
                                        <div className="flex gap-3">

                                            <button
                                                onClick={() => handleEdit(item)}
                                                title="Edit Shipment"
                                            >
                                                <Edit size={18} className="text-blue-600" />
                                            </button>

                                            <button
                                                onClick={() => handleDelete(item.id)}
                                                title="Delete Shipment"
                                            >
                                                <Trash2 size={18} className="text-red-600" />
                                            </button>

                                        </div>
                                    </td>

                                </tr>

                            ))

                        ) : (

                            <tr>
                                <td colSpan="6" className="text-center p-8 text-gray-500">
                                    No shipments found
                                </td>
                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

        </Layout>
    );
};

export default Shipments;
