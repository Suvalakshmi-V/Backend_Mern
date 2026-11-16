import { Routes, Route } from "react-router-dom";

import NavBar from "../component/NavBar.jsx";
import Footer from "../component/Footer.jsx";

import Home from "../pages/Home";
import About from "../pages/About";
import MyDiwali from "../pages/MyDewali";
import Gallery from "../pages/Gallery";
import Celebrations from "../pages/Celebrations";
import Login from "../pages/Login";
import Register from "../pages/Register";

const AppRoute = () => {

    return (

        <div className="min-h-screen bg-[#fffdf8]">

            <NavBar />

            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/about" element={<About />} />

                <Route path="/my-diwali" element={<MyDiwali />} />

                <Route path="/gallery" element={<Gallery />} />

                <Route path="/celebrations" element={<Celebrations />} />

                <Route path="/login" element={<Login />} />

                <Route  path="/register" element={<Register />} />

            </Routes>

            <Footer />

        </div>

    );

};

export default AppRoute;