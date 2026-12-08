
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import Layout from "../components/Layout";
import { User, Lock, Save } from "lucide-react";

const Settings = () => {

    const { loggedInUser } = useAuth();

    const [name, setName] = useState(loggedInUser?.name || "");
    const [email, setEmail] = useState(loggedInUser?.email || "");
    const [message, setMessage] = useState("");

    const handleSave = (e) => {
        e.preventDefault();

        if (!name.trim() || !email.trim()) {
            setMessage("Please fill all fields");
            return;
        }

        const updatedUser = {
            ...loggedInUser,
            name: name.trim(),
            email: email.trim().toLowerCase()
        };

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const emailExists = users.some(
            (user) =>
                user.email === updatedUser.email &&
                user.id !== updatedUser.id
        );

        if (emailExists) {
            setMessage("Email already exists");
            return;
        }

        const updatedUsers = users.map((user) =>
            user.id === updatedUser.id ? updatedUser : user
        );

        localStorage.setItem("users", JSON.stringify(updatedUsers));
        localStorage.setItem("loggedInUser", JSON.stringify(updatedUser));

        window.location.reload();
    };

    return (
        <Layout>
            <div className="max-w-3xl mx-auto">
                <h1 className="text-2xl font-bold text-slate-800">
                    Settings
                </h1>

                <p className="text-slate-500 mt-1 mb-6">
                    Manage your account information
                </p>

                <div className="bg-white rounded-xl shadow-sm p-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="bg-blue-100 p-3 rounded-lg">
                            <User className="text-blue-600" size={24} />
                        </div>

                        <div>
                            <h2 className="font-semibold text-lg">
                                Profile Information
                            </h2>
                            <p className="text-sm text-slate-500">
                                Update your personal details
                            </p>
                        </div>
                    </div>

                    <form onSubmit={handleSave} className="space-y-5">

                        <div>
                            <label className="block font-medium mb-2">
                                Full Name
                            </label>

                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block font-medium mb-2">
                                Email Address
                            </label>

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block font-medium mb-2">
                                Role
                            </label>

                            <input
                                type="text"
                                value={loggedInUser?.role || ""}
                                disabled
                                className="w-full border border-slate-200 bg-slate-100 rounded-lg p-3 capitalize"
                            />
                        </div>

                        {message && (
                            <p className="text-red-600 text-sm">
                                {message}
                            </p>
                        )}

                        <button
                            type="submit"
                            className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
                        >
                            <Save size={18} />
                            Save Changes
                        </button>

                    </form>
                </div>
            </div>
        </Layout>
    );
};

export default Settings;
