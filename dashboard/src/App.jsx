import { useContext, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { Context } from "./context/Context.jsx";
import api from "./axios.js";

import Sidebar from "./pages/Sidebar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Login from "./pages/Login.jsx";
import AddNewDoctor from "./pages/AddNewDoctor.jsx";
import AddNewAdmin from "./pages/AddNewAdmin.jsx";
import Doctors from "./pages/Doctors.jsx";
import Message from "./pages/Message.jsx";

import "./App.css";

const App = () => {
    const { setIsAuthenticated, setUser } = useContext(Context);

    // ✅ FIX: empty deps — no infinite loop
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const { data } = await api.get("/user/admin/me");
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
            <Sidebar />
            <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/login" element={<Login />} />
                <Route path="/doctors/addnew" element={<AddNewDoctor />} />
                <Route path="/admin/addnew" element={<AddNewAdmin />} />
                <Route path="/message" element={<Message />} />
                <Route path="/doctors" element={<Doctors />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            <ToastContainer position="top-center" />
        </Router>
    );
};

export default App;