import { useContext, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Context } from "../context/Context.jsx";
import api from "../axios.js";

const Register = () => {
    const { isAuthenticated, setIsAuthenticated, setUser } =
        useContext(Context);
    const navigate = useNavigate();

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [nic, setNic] = useState("");
    const [dob, setDob] = useState("");
    const [gender, setGender] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async (e) => {
        e.preventDefault();
        if (!dob) return toast.error("Please select your date of birth");

        const [year, month, day] = dob.split("-");
        const dobFormatted = `${day}/${month}/${year}`;

        try {
            const { data } = await api.post("/user/patient/register", {
                firstName,
                lastName,
                email,
                phone,
                nic,
                dob: dobFormatted,
                gender,
                password,
                role: "Patient",
            });
            toast.success(data.message);
            setIsAuthenticated(true);
            setUser(data.user);
            navigate("/");
        } catch (error) {
            toast.error(error.response?.data?.message || "Registration failed");
        }
    };

    if (isAuthenticated) return <Navigate to="/" replace />;

    return (
        <div className="container form-component register-form">
            <h2>Sign Up</h2>
            <p>Please sign up to continue</p>
            <form onSubmit={handleRegister}>
                <div>
                    <input
                        type="text"
                        placeholder="First Name"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        minLength={3}
                        required
                    />
                    <input
                        type="text"
                        placeholder="Last Name"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        minLength={3}
                        required
                    />
                </div>
                <div>
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="text"
                        inputMode="numeric"
                        placeholder="Phone (11 digits)"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        minLength={11}
                        maxLength={11}
                        required
                    />
                </div>
                <div>
                    <input
                        type="text"
                        inputMode="numeric"
                        placeholder="CNIC (13 digits)"
                        value={nic}
                        onChange={(e) => setNic(e.target.value)}
                        minLength={13}
                        maxLength={13}
                        required
                    />
                    <input
                        type="date"
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <select
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                        required
                    >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                    </select>
                    <input
                        type="password"
                        placeholder="Password (min 8 chars)"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        minLength={8}
                        required
                    />
                </div>
                <div
                    style={{
                        gap: "10px",
                        justifyContent: "flex-end",
                        alignItems: "center",
                        flexDirection: "row",
                    }}
                >
                    <p style={{ marginBottom: 0 }}>Already registered?</p>
                    <Link to="/login" style={{ textDecoration: "none" }}>
                        Login Now
                    </Link>
                </div>
                <div style={{ justifyContent: "center", alignItems: "center" }}>
                    <button type="submit">Register</button>
                </div>
            </form>
        </div>
    );
};

export default Register;