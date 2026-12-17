import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {

    const navigate = useNavigate();

    const [name, setName] = useState("");

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const handleRegister = (e) => {

        e.preventDefault();

        alert("Registration UI Demo! Backend connection is required.");

    };

    return (

        <div className="min-h-[75vh] flex items-center justify-center px-5 py-12">

            <form
                onSubmit={handleRegister}
                className="bg-white shadow-xl border border-orange-100 rounded-2xl p-10 w-full max-w-md"
            >

                <div className="text-center mb-7">

                    <p className="text-4xl">✨</p>

                    <h1 className="text-3xl font-bold text-gray-800 mt-3">
                        Create Account
                    </h1>

                    <p className="text-gray-500 text-sm mt-2">
                        Join our Diwali celebration.
                    </p>

                </div>

                <label className="text-sm font-semibold text-gray-700">
                    Full Name
                </label>

                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    required
                    className="w-full border p-3 rounded-lg mt-2 mb-4 outline-none focus:ring-2 focus:ring-orange-400"
                />

                <label className="text-sm font-semibold text-gray-700">
                    Email Address
                </label>

                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="w-full border p-3 rounded-lg mt-2 mb-4 outline-none focus:ring-2 focus:ring-orange-400"
                />

                <label className="text-sm font-semibold text-gray-700">
                    Password
                </label>

                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a password"
                    required
                    minLength={6}
                    className="w-full border p-3 rounded-lg mt-2 mb-6 outline-none focus:ring-2 focus:ring-orange-400"
                />

                <button
                    type="submit"
                    className="w-full bg-orange-600 text-white py-3 rounded-lg hover:bg-orange-700"
                >
                    Register
                </button>

                <p className="text-center text-sm text-gray-500 mt-6">

                    Already have an account?

                    <button
                        type="button"
                        onClick={() => navigate("/login")}
                        className="text-orange-600 font-bold ml-2"
                    >
                        Login
                    </button>

                </p>

                <button
                    type="button"
                    onClick={() => navigate("/")}
                    className="block mx-auto text-sm text-gray-500 mt-5"
                >
                    ← Back to Home
                </button>

            </form>

        </div>

    );

};

export default Register;