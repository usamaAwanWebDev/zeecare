import { useContext, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { Context } from "../context/Context.jsx";
import api from "../axios.js";

const AddNewAdmin = () => {
    const { isAuthenticated } = useContext(Context);
    const navigate = useNavigate();

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [nic, setNic] = useState("");
    const [dob, setDob] = useState("");
    const [gender, setGender] = useState("");
    const [password, setPassword] = useState("");

    const handleAddNewAdmin = async (e) => {
        e.preventDefault();
        if (!dob) return toast.error("Please select date of birth");

        const [year, month, day] = dob.split("-");
        const dobFormatted = `${day}/${month}/${year}`;

        try {
            const { data } = await api.post("/user/admin/addnew", {
                firstName,
                lastName,
                email,
                phone,
                nic,
                dob: dobFormatted,
                gender,
                password,
                role: "Admin",
            });
            toast.success(data.message);
            navigate("/");
        } catch (error) {
            toast.error(error.response?.data?.message || "Something went wrong");
        }
    };

    if (!isAuthenticated) return <Navigate to="/login" replace />;

    return (
        <section className="page">
            <div className="container form-component add-admin-form">
                <img src="/logo.png" alt="Zee Care" className="logo" />
                <h1 className="form-title">Add New Admin</h1>
                <form onSubmit={handleAddNewAdmin}>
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
                    <div style={{ justifyContent: "center", alignItems: "center" }}>
                        <button type="submit">Add New Admin</button>
                    </div>
                </form>
            </div>
        </section>
    );
};

export default AddNewAdmin;