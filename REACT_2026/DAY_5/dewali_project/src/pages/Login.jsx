import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const handleLogin = (e) => {

        e.preventDefault();

        alert("Login UI Demo! Backend connection is required.");

    };

    return (

        <div className="min-h-[75vh] flex items-center justify-center px-5 py-12">

            <form
                onSubmit={handleLogin}
                className="bg-white shadow-xl border border-orange-100 rounded-2xl p-10 w-full max-w-md"
            >

                <div className="text-center mb-8">

                    <p className="text-4xl">🪔</p>

                    <h1 className="text-3xl font-bold text-gray-800 mt-4">
                        Welcome Back
                    </h1>

                    <p className="text-gray-500 text-sm mt-2">
                        Login to your Diwali account.
                    </p>

                </div>

                <label className="text-sm font-semibold text-gray-700">
                    Email Address
                </label>

                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="w-full border p-3 rounded-lg mt-2 mb-5 outline-none focus:ring-2 focus:ring-orange-400"
                />

                <label className="text-sm font-semibold text-gray-700">
                    Password
                </label>

                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    className="w-full border p-3 rounded-lg mt-2 mb-6 outline-none focus:ring-2 focus:ring-orange-400"
                />

                <button
                    type="submit"
                    className="w-full bg-orange-600 text-white py-3 rounded-lg hover:bg-orange-700"
                >
                    Login
                </button>

                <p className="text-center text-sm text-gray-500 mt-6">

                    Don't have an account?

                    <button
                        type="button"
                        onClick={() => navigate("/register")}
                        className="text-orange-600 font-bold ml-2"
                    >
                        Register
                    </button>

                </p>

                <button
                    type="button"
                    onClick={() => navigate("/")}
                    className="block mx-auto text-sm text-gray-500 mt-5 hover:text-orange-600"
                >
                    ← Back to Home
                </button>

            </form>

        </div>

    );

};

export default Login;