import { useContext, useEffect, useState } from "react";
import { Context } from "../context/Context.jsx";
import { useNavigate } from "react-router-dom";
import api from "../axios.js";
import { toast } from "react-toastify";

const AppointmentForm = () => {
    const { isAuthenticated, user } = useContext(Context);
    const navigate = useNavigate();

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [nic, setNic] = useState("");
    const [dob, setDob] = useState("");
    const [gender, setGender] = useState("");
    const [appointmentDate, setAppointmentDate] = useState("");
    const [department, setDepartment] = useState("");
    const [doctorFirstName, setDoctorFirstName] = useState("");
    const [doctorLastName, setDoctorLastName] = useState("");
    const [address, setAddress] = useState("");
    const [hasVisited, setHasVisited] = useState(false);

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

    const [doctors, setDoctors] = useState([]);

    // Prefill patient details from logged-in user
    useEffect(() => {
        if (user) {
            setFirstName(user.firstName || "");
            setLastName(user.lastName || "");
            setEmail(user.email || "");
            setPhone(user.phone || "");
            setNic(user.nic || "");
            setGender(user.gender || "");
            if (user.dob) {
                const d = new Date(user.dob);
                if (!Number.isNaN(d.getTime())) {
                    const yyyy = d.getFullYear();
                    const mm = String(d.getMonth() + 1).padStart(2, "0");
                    const dd = String(d.getDate()).padStart(2, "0");
                    setDob(`${yyyy}-${mm}-${dd}`);
                }
            }
        }
    }, [user]);

    // Fetch doctors filtered by department
    useEffect(() => {
        const fetchDoctors = async () => {
            if (!department) {
                setDoctors([]);
                return;
            }
            try {
                const { data } = await api.get("/user/doctors");
                setDoctors(
                    data.doctors.filter((d) => d.doctorDepartment === department)
                );
            } catch {
                setDoctors([]);
            }
        };
        fetchDoctors();
    }, [department]);

    const handleAppointment = async (e) => {
        e.preventDefault();

        // ✅ FIX: validate DOB before splitting
        if (!dob) {
            return toast.error("Please select your date of birth");
        }
        if (!appointmentDate) {
            return toast.error("Please select an appointment date");
        }
        if (!doctorFirstName || !doctorLastName) {
            return toast.error("Please select a doctor");
        }

        const [year, month, day] = dob.split("-");
        const dobFormatted = `${day}/${month}/${year}`;

        try {
            const { data } = await api.post("/appointment/post", {
                firstName,
                lastName,
                email,
                phone,
                gender,
                dob: dobFormatted,
                nic,
                appointment_date: appointmentDate,
                department,
                doctor_firstName: doctorFirstName,
                doctor_lastName: doctorLastName,
                hasVisited,
                address,
            });
            toast.success(data.message);
            navigate("/");
        } catch (error) {
            const msg =
                error.response?.data?.message ||
                "Please login to book an appointment";
            toast.error(msg);
            if (!isAuthenticated) navigate("/login");
        }
    };

    return (
        <section className="container form-component appointment-form">
            <h2>Book an Appointment</h2>
            <form onSubmit={handleAppointment}>
                <div>
                    <input
                        type="text"
                        placeholder="First Name"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        required
                    />
                    <input
                        type="text"
                        placeholder="Last Name"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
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
                        type="datetime-local"
                        value={appointmentDate}
                        onChange={(e) => setAppointmentDate(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <select
                        value={department}
                        onChange={(e) => {
                            setDepartment(e.target.value);
                            setDoctorFirstName("");
                            setDoctorLastName("");
                        }}
                        required
                    >
                        <option value="">Select Department</option>
                        {departmentsArray.map((dep, i) => (
                            <option key={i} value={dep}>{dep}</option>
                        ))}
                    </select>
                    <select
                        value={`${doctorFirstName}|${doctorLastName}`}
                        onChange={(e) => {
                            const [f, l] = e.target.value.split("|");
                            setDoctorFirstName(f);
                            setDoctorLastName(l);
                        }}
                        disabled={!department}
                        required
                    >
                        <option value="|">Select Doctor</option>
                        {doctors.map((doc) => (
                            <option
                                key={doc._id}
                                value={`${doc.firstName}|${doc.lastName}`}
                            >
                                {doc.firstName} {doc.lastName}
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    <input
                        type="text"
                        placeholder="Address"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        required
                    />
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <input
                            type="checkbox"
                            id="hasVisited"
                            checked={hasVisited}
                            onChange={(e) => setHasVisited(e.target.checked)}
                            style={{ flex: "0 0 auto", width: "auto" }}
                        />
                        <label htmlFor="hasVisited">Has visited before</label>
                    </div>
                </div>
                <div style={{ justifyContent: "center", alignItems: "center" }}>
                    <button type="submit">Book Appointment</button>
                </div>
            </form>
        </section>
    );
};

export default AppointmentForm;