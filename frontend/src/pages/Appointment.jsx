import { useContext } from "react";
import { Navigate } from "react-router-dom";
import Hero from "../components/Hero.jsx";
import AppointmentForm from "../components/AppointmentForm.jsx";
import { Context } from "../context/Context.jsx";

const Appointment = () => {
    const { isAuthenticated } = useContext(Context);

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return (
        <div>
            <Hero
                title="Schedule Your Appointment | Zee Care Medical Institute"
                imageUrl="/signin.png"
                alt="appointment"
            />
            <AppointmentForm />
        </div>
    );
};

export default Appointment;