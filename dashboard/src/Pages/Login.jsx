import { useContext, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { Context } from "../context/Context.jsx";
import api from "../axios.js";

const Login = () => {
    const { isAuthenticated, setIsAuthenticated, setUser } =
        useContext(Context);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            return toast.error("Passwords do not match");
        }
        try {
            const { data } = await api.post("/user/login", {
                email,
                password,
                confirmPassword,
                role: "Admin",
            });
            toast.success(data.message);
            setIsAuthenticated(true);
            setUser(data.user);
            navigate("/");
        } catch (error) {
            toast.error(error.response?.data?.message || "Login failed");
        }
    };

    if (isAuthenticated) return <Navigate to="/" replace />;

    return (
        <div className="container form-component">
            <img src="/logo.png" alt="Zee Care" className="logo" />
            <h1 className="form-title">Welcome to Zee Care</h1>
            <p>Only admins are allowed to access these resources</p>
            <form onSubmit={handleLogin}>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                />
                <div style={{ justifyContent: "center", alignItems: "center" }}>
                    <button type="submit">Login</button>
                </div>
            </form>
        </div>
    );
};

export default Login;