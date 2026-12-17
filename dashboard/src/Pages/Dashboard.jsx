import { useContext, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { GoCheckCircleFill } from "react-icons/go";
import { AiFillCloseCircle } from "react-icons/ai";
import { toast } from "react-toastify";

import { Context } from "../context/Context.jsx";
import api from "../axios.js";

const Dashboard = () => {
    const { isAuthenticated, user } = useContext(Context);
    const [appointments, setAppointments] = useState([]);
    const [doctors, setDoctors] = useState([]);

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                // ✅ FIX: singular /appointment, not /appointments
                const { data } = await api.get("/appointment/getall");
                setAppointments(data.appointments || []);
            } catch (error) {
                console.error("Error fetching appointments:", error);
                setAppointments([]);
            }
        };

        const fetchDoctors = async () => {
            try {
                const { data } = await api.get("/user/doctors");
                setDoctors(data.doctors || []);
            } catch {
                setDoctors([]);
            }
        };

        fetchAppointments();
        fetchDoctors();
    }, []);

    const handleUpdateStatus = async (appointmentId, status) => {
        try {
            const { data } = await api.put(
                `/appointment/update/${appointmentId}`,
                { status }
            );
            setAppointments((prev) =>
                prev.map((a) =>
                    a._id === appointmentId ? { ...a, status } : a
                )
            );
            toast.success(data.message);
        } catch (error) {
            toast.error(error.response?.data?.message || "Update failed");
        }
    };

    if (!isAuthenticated) return <Navigate to="/login" replace />;

    return (
        <section className="dashboard page">
            <div className="banner">
                <div className="firstBox">
                    <img src="/doc.png" alt="doctor" />
                    <div className="content">
                        <div>
                            <p>Assalam o Alaikum,</p>
                            <h5>
                                {user
                                    ? `${user.firstName || ""} ${user.lastName || ""}`
                                    : "Admin"}
                            </h5>
                        </div>
                        <p>
                            Welcome to the Zee Care admin dashboard. Manage
                            appointments, doctors and messages from here.
                        </p>
                    </div>
                </div>

                <div className="secondBox">
                    <p>Total Appointments</p>
                    <h3>{appointments.length}</h3>
                </div>

                <div className="thirdBox">
                    <p>Registered Doctors</p>
                    <h3>{doctors.length}</h3>
                </div>
            </div>

            <div className="banner">
                <h5>Appointments</h5>
                <table>
                    <thead>
                        <tr>
                            <th>Patient</th>
                            <th>Date</th>
                            <th>Doctor</th>
                            <th>Department</th>
                            <th>Status</th>
                            <th>Visited</th>
                        </tr>
                    </thead>
                    <tbody>
                        {appointments.length > 0 ? (
                            appointments.map((appointment) => (
                                <tr key={appointment._id}>
                                    <td>
                                        {`${appointment.firstName} ${appointment.lastName}`}
                                    </td>
                                    <td>
                                        {appointment.appointment_date?.substring(0, 16)}
                                    </td>
                                    <td>
                                        {`${appointment.doctor?.firstName || ""} ${appointment.doctor?.lastName || ""}`}
                                    </td>
                                    <td>{appointment.department}</td>
                                    <td>
                                        <select
                                            className={
                                                appointment.status === "Pending"
                                                    ? "value-pending"
                                                    : appointment.status === "Rejected"
                                                    ? "value-rejected"
                                                    : "value-accepted"
                                            }
                                            value={appointment.status}
                                            onChange={(e) =>
                                                handleUpdateStatus(
                                                    appointment._id,
                                                    e.target.value
                                                )
                                            }
                                        >
                                            <option value="Pending">Pending</option>
                                            <option value="Accepted">Accepted</option>
                                            <option value="Rejected">Rejected</option>
                                        </select>
                                    </td>
                                    <td>
                                        {appointment.hasVisited === true ? (
                                            <GoCheckCircleFill className="green" />
                                        ) : (
                                            <AiFillCloseCircle className="red" />
                                        )}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={6} style={{ textAlign: "center", padding: "20px" }}>
                                    No Appointments
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    );
};

export default Dashboard;