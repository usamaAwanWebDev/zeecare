import { useContext, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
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
                role: "Patient",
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
        <div className="container form-component login-form">
            <h2>Sign In</h2>
            <p>Please login to continue</p>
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
                <div
                    style={{
                        gap: "10px",
                        justifyContent: "flex-end",
                        alignItems: "center",
                        flexDirection: "row",
                    }}
                >
                    <p style={{ marginBottom: 0 }}>Don't have an account?</p>
                    <Link to="/register" style={{ textDecoration: "none" }}>
                        Register Now
                    </Link>
                </div>
                <div style={{ justifyContent: "center", alignItems: "center" }}>
                    <button type="submit">Login</button>
                </div>
            </form>
        </div>
    );
};

export default Login;