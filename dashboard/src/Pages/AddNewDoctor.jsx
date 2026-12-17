import { useContext, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Context } from "../context/Context.jsx";
import api from "../axios.js";

const departmentsArray = [
    "Pediatrics",
    "Orthopedics",
    "Cardiology",
    "Neurology",
    "Oncology",
    "Radiology",
    "Physical Therapy",
    "Dermatology",
    "ENT",
];

const AddNewDoctor = () => {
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
    const [doctorDepartment, setDoctorDepartment] = useState("");
    const [docAvatar, setDocAvatar] = useState(null);
    const [docAvatarPreview, setDocAvatarPreview] = useState("");

    const handleAvatar = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setDocAvatar(file);
        const reader = new FileReader();
        reader.onload = () => setDocAvatarPreview(reader.result);
        reader.readAsDataURL(file);
    };

    const handleAddNewDoctor = async (e) => {
        e.preventDefault();
        if (!dob) return toast.error("Please select date of birth");
        if (!docAvatar) return toast.error("Please upload a doctor avatar");
        if (!doctorDepartment) return toast.error("Please select a department");

        const [year, month, day] = dob.split("-");
        const dobFormatted = `${day}/${month}/${year}`;

        try {
            const formData = new FormData();
            formData.append("firstName", firstName);
            formData.append("lastName", lastName);
            formData.append("email", email);
            formData.append("phone", phone);
            formData.append("nic", nic);
            formData.append("gender", gender);
            formData.append("password", password);
            formData.append("doctorDepartment", doctorDepartment);
            formData.append("docAvatar", docAvatar);
            formData.append("dob", dobFormatted);

            const { data } = await api.post("/user/doctor/addnew", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            toast.success(data.message);
            navigate("/doctors");
        } catch (error) {
            toast.error(error.response?.data?.message || "Something went wrong");
        }
    };

    if (!isAuthenticated) return <Navigate to="/login" replace />;

    return (
        <section className="page">
            <div
                style={{
                    maxWidth: "1150px",
                    margin: "0 auto",
                    padding: "20px",
                    background: "#e5e5e5",
                }}
            >
                <div style={{ textAlign: "center", marginBottom: "30px" }}>
                    <img
                        src="/logo.png"
                        alt="Zee Care"
                        style={{ width: "150px", marginBottom: "10px" }}
                    />
                    <h1 style={{ fontSize: "28px", color: "#111" }}>
                        Register a New Doctor
                    </h1>
                </div>

                <form
                    onSubmit={handleAddNewDoctor}
                    style={{
                        display: "flex",
                        gap: "30px",
                        alignItems: "flex-start",
                        flexWrap: "wrap",
                    }}
                >
                    {/* LEFT: avatar */}
                    <div
                        style={{
                            flex: "0 0 280px",
                            display: "flex",
                            flexDirection: "column",
                            gap: "12px",
                        }}
                    >
                        <img
                            src={docAvatarPreview || "/docHolder.jpg"}
                            alt="Doctor Avatar"
                            style={{
                                width: "100%",
                                height: "320px",
                                objectFit: "cover",
                                borderRadius: "8px",
                                border: "1px solid #ddd",
                                background: "#f0f0f0",
                            }}
                        />
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleAvatar}
                            required
                            style={{
                                width: "100%",
                                fontSize: "14px",
                                padding: "8px",
                                border: "1px solid #ccc",
                                borderRadius: "6px",
                                background: "#fff",
                            }}
                        />
                    </div>

                    {/* RIGHT: fields */}
                    <div
                        style={{
                            flex: "1 1 500px",
                            display: "flex",
                            flexDirection: "column",
                            gap: "16px",
                        }}
                    >
                        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                            <input
                                type="text"
                                placeholder="First Name"
                                value={firstName}
                                onChange={(e) => setFirstName(e.target.value)}
                                minLength={3}
                                required
                                style={inputStyle}
                            />
                            <input
                                type="text"
                                placeholder="Last Name"
                                value={lastName}
                                onChange={(e) => setLastName(e.target.value)}
                                minLength={3}
                                required
                                style={inputStyle}
                            />
                        </div>

                        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                            <input
                                type="email"
                                placeholder="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                style={inputStyle}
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
                                style={inputStyle}
                            />
                        </div>

                        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                            <input
                                type="text"
                                inputMode="numeric"
                                placeholder="CNIC (13 digits)"
                                value={nic}
                                onChange={(e) => setNic(e.target.value)}
                                minLength={13}
                                maxLength={13}
                                required
                                style={inputStyle}
                            />
                            <input
                                type="date"
                                value={dob}
                                onChange={(e) => setDob(e.target.value)}
                                required
                                style={inputStyle}
                            />
                        </div>

                        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                            <select
                                value={gender}
                                onChange={(e) => setGender(e.target.value)}
                                required
                                style={inputStyle}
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
                                style={inputStyle}
                            />
                        </div>

                        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                            <select
                                value={doctorDepartment}
                                onChange={(e) => setDoctorDepartment(e.target.value)}
                                required
                                style={inputStyle}
                            >
                                <option value="">Select Department</option>
                                {departmentsArray.map((dep, i) => (
                                    <option key={i} value={dep}>
                                        {dep}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div style={{ display: "flex", justifyContent: "center", marginTop: "10px" }}>
                            <button
                                type="submit"
                                style={{
                                    padding: "12px 40px",
                                    color: "#fff",
                                    fontWeight: "700",
                                    border: "none",
                                    borderRadius: "8px",
                                    fontSize: "18px",
                                    background: "linear-gradient(140deg, #9083d5, #271776ca)",
                                    cursor: "pointer",
                                }}
                            >
                                Register New Doctor
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </section>
    );
};

const inputStyle = {
    flex: "1 1 200px",
    padding: "12px 14px",
    fontSize: "16px",
    borderRadius: "7px",
    border: "1px solid #999",
    minWidth: "0",
    width: "100%",
};

export default AddNewDoctor;