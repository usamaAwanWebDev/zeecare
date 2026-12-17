import { useContext, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Context } from "./context/Context.jsx";
import api from "./axios.js";

import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Appointment from "./pages/Appointment.jsx";
import AboutUs from "./pages/AboutUs.jsx";
import Register from "./pages/Register.jsx";
import Login from "./pages/Login.jsx";

import "./App.css";

const App = () => {
    const { setIsAuthenticated, setUser } = useContext(Context);

    // ✅ FIX: empty deps — no infinite loop
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const { data } = await api.get("/user/patient/me");
                setIsAuthenticated(true);
                setUser(data.user);
            } catch {
                setIsAuthenticated(false);
                setUser(null);
            }
        };
        fetchUser();
    }, [setIsAuthenticated, setUser]);

    return (
        <Router>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/appointment" element={<Appointment />} />
                <Route path="/about" element={<AboutUs />} />
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            <Footer />
            <ToastContainer position="top-center" />
        </Router>
    );
};

export default App;