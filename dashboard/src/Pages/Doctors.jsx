import { useContext, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Context } from "../context/Context.jsx";
import api from "../axios.js";

// Backend origin without /api/v1
const BACKEND_ORIGIN = (import.meta.env.VITE_BACKEND_URL || "http://localhost:4000/api/v1")
    .replace(/\/api\/v1\/?$/, "");

const Doctors = () => {
    const { isAuthenticated } = useContext(Context);
    const [doctors, setDoctors] = useState([]);

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const { data } = await api.get("/user/doctors");
                setDoctors(data.doctors || []);
            } catch (error) {
                toast.error(error.response?.data?.message || "Failed to load doctors");
                setDoctors([]);
            }
        };
        fetchDoctors();
    }, []);

    if (!isAuthenticated) return <Navigate to="/login" replace />;

    return (
        <section className="page doctors">
            <h1>Doctors</h1>
            <div className="banner">
                {doctors.length > 0 ? (
                    doctors.map((doctor) => (
                        <div className="card" key={doctor._id}>
                            <img
                                src={
                                    doctor.docAvatar?.url
                                        ? `${BACKEND_ORIGIN}${doctor.docAvatar.url}`
                                        : "/docHolder.jpg"
                                }
                                alt={`${doctor.firstName} ${doctor.lastName}`}
                            />
                            <h4>{`${doctor.firstName} ${doctor.lastName}`}</h4>
                            <div className="details">
                                <p>Email: <span>{doctor.email}</span></p>
                                <p>Phone: <span>{doctor.phone}</span></p>
                                <p>DOB: <span>{new Date(doctor.dob).toLocaleDateString()}</span></p>
                                <p>Department: <span>{doctor.doctorDepartment}</span></p>
                                <p>NIC: <span>{doctor.nic}</span></p>
                                <p>Gender: <span>{doctor.gender}</span></p>
                            </div>
                        </div>
                    ))
                ) : (
                    <h1>No Doctors Registered Yet</h1>
                )}
            </div>
        </section>
    );
};

export default Doctors;