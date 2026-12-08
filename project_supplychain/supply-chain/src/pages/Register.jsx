
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [role, setRole] = useState("");
    const [passwordStrength, setPasswordStrength] = useState("");

    const navigate = useNavigate();

    // Password Strength Check
    const checkPasswordStrength = (value) => {

        if (
            value.length >= 8 &&
            /[A-Z]/.test(value) &&
            /[a-z]/.test(value) &&
            /[0-9]/.test(value) &&
            /[^A-Za-z0-9]/.test(value)
        ) {
            setPasswordStrength("Strong");
        }
        else if (value.length >= 6) {
            setPasswordStrength("Medium");
        }
        else {
            setPasswordStrength("Weak");
        }
    };

    // Register Function
    const handleRegister = (e) => {

        e.preventDefault();

        if (!name || !email || !password || !confirmPassword || !role) {
            alert("Please fill all fields");
            return;
        }

        if (
            password.length < 8 ||
            !/[A-Z]/.test(password) ||
            !/[a-z]/.test(password) ||
            !/[0-9]/.test(password) ||
            !/[^A-Za-z0-9]/.test(password)
        ) {
            alert("Password must contain 8 characters, uppercase, lowercase, number and special character");
            return;
        }

        if (password !== confirmPassword) {
            alert("Password and Confirm Password do not match");
            return;
        }

        const existingUsers =
            JSON.parse(localStorage.getItem("users")) || [];

        const userExists = existingUsers.find(
            (user) => user.email.toLowerCase() === email.trim().toLowerCase()
        );

        if (userExists) {
            alert("Email already registered");
            return;
        }

        const newUser = {
            id: Date.now(),
            name: name.trim(),
            email: email.trim().toLowerCase(),
            password,
            role
        };

        const updatedUsers = [...existingUsers, newUser];

        localStorage.setItem("users", JSON.stringify(updatedUsers));

        alert("Registration Successful!");

        navigate("/");
    };

    return (

        <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">

            <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">

                <h1 className="text-2xl font-bold text-center text-blue-700">
                    Supply Chain
                </h1>

                <p className="text-center text-gray-500 mt-2">
                    Create your account
                </p>

                <form onSubmit={handleRegister} className="mt-8">

                    {/* Full Name */}

                    <label className="block mb-2 font-medium">
                        Full Name
                    </label>

                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your name"
                        className="w-full border p-3 rounded-lg mb-4 outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    {/* Email */}

                    <label className="block mb-2 font-medium">
                        Email Address
                    </label>

                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        className="w-full border p-3 rounded-lg mb-4 outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    {/* Password */}

                    <label className="block mb-2 font-medium">
                        Password
                    </label>

                    <input
                        type="password"
                        value={password}
                        onChange={(e) => {
                            setPassword(e.target.value);
                            checkPasswordStrength(e.target.value);
                        }}
                        placeholder="Enter your password"
                        className="w-full border p-3 rounded-lg mb-2 outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    {/* Password Strength */}

                    <div className="flex justify-between items-center mb-4">

                        <span className="text-sm text-gray-500">
                            Password Strength
                        </span>

                        <span className={`text-sm font-semibold ${
                            passwordStrength === "Strong"
                                ? "text-green-600"
                                : passwordStrength === "Medium"
                                ? "text-yellow-600"
                                : "text-red-600"
                        }`}>
                            {passwordStrength}
                        </span>

                    </div>

                    {/* Password Requirements */}

                    <div className="text-xs text-gray-500 mb-4 space-y-1">

                        <p>• Minimum 8 characters</p>
                        <p>• At least one uppercase letter (A-Z)</p>
                        <p>• At least one lowercase letter (a-z)</p>
                        <p>• At least one number (0-9)</p>
                        <p>• At least one special character (@, #, $)</p>

                    </div>

                    {/* Confirm Password */}

                    <label className="block mb-2 font-medium">
                        Confirm Password
                    </label>

                    <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Confirm your password"
                        className="w-full border p-3 rounded-lg mb-5 outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    {/* Role */}

                    <label className="block mb-2 font-medium">
                        Select Role
                    </label>

                    <select
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="w-full border p-3 rounded-lg mb-5 outline-none focus:ring-2 focus:ring-blue-500"
                    >

                        <option value="">Select your role</option>
                        <option value="admin">Admin</option>
                        <option value="warehouse">Warehouse Manager</option>
                        <option value="logistics">Logistics Manager</option>
                        <option value="driver">Driver</option>

                    </select>

                    {/* Register Button */}

                    <button
                        type="submit"
                        className="w-full bg-blue-700 text-white p-3 rounded-lg hover:bg-blue-800 transition"
                    >
                        Register
                    </button>

                </form>

                <p className="text-center mt-6 text-gray-600">

                    Already have an account?

                    <Link
                        to="/"
                        className="text-blue-700 font-semibold ml-2"
                    >
                        Login
                    </Link>

                </p>

            </div>

        </div>

    );
};

export default Register;
