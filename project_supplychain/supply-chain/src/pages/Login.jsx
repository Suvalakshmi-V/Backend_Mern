
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Package } from "lucide-react";

const Login = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = (e) => {

        e.preventDefault();

        if (!email.trim() || !password) {
            alert("Please fill all fields");
            return;
        }

        const existingUsers =
            JSON.parse(localStorage.getItem("users")) || [];

        const loginUser = existingUsers.find(
            (user) =>
                user.email === email.trim().toLowerCase() &&
                user.password === password
        );

        if (!loginUser) {
            alert("Invalid Email or Password");
            return;
        }

        login(loginUser);

        alert("Login Successful!");

        navigate("/dashboard");
    };

    return (

        <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">

            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

                <div className="flex justify-center mb-4">
                    <div className="bg-blue-100 p-4 rounded-xl">
                        <Package size={35} className="text-blue-700" />
                    </div>
                </div>

                <h1 className="text-2xl font-bold text-center text-blue-700">
                    Supply Chain
                </h1>

                <p className="text-center text-gray-500 mt-2">
                    Welcome Back! Login to your account
                </p>

                <form onSubmit={handleLogin} className="mt-8">

                    <label className="block mb-2 font-medium">
                        Email Address
                    </label>

                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        className="w-full border border-gray-300 p-3 rounded-lg mb-5 outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <label className="block mb-2 font-medium">
                        Password
                    </label>

                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        className="w-full border border-gray-300 p-3 rounded-lg mb-5 outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <button
                        type="submit"
                        className="w-full bg-blue-700 text-white p-3 rounded-lg font-semibold hover:bg-blue-800 transition"
                    >
                        Login
                    </button>

                </form>

                <p className="text-center mt-6 text-gray-600">
                    Don't have an account?

                    <Link
                        to="/register"
                        className="text-blue-700 font-semibold ml-2"
                    >
                        Register
                    </Link>
                </p>

            </div>

        </div>
    );
};

export default Login;
