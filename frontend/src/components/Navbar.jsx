import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoMdClose } from "react-icons/io";
import { Context } from "../context/Context.jsx";
import api from "../axios.js";
import { toast } from "react-toastify";

const Navbar = () => {
    const { isAuthenticated, setIsAuthenticated, setUser } = useContext(Context);
    const [show, setShow] = useState(false);
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            const { data } = await api.get("/user/patient/logout");
            toast.success(data.message);
            setIsAuthenticated(false);
            setUser(null);
            navigate("/login");
        } catch (error) {
            toast.error(error.response?.data?.message || "Logout failed");
        }
    };

    return (
        <nav className="container">
            <div className="logo">
                <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
                    <img src="/logo.png" alt="Zee Care" className="logo" />
                </Link>
            </div>
            <div className="navLinks">
                <div className={show ? "showmenu" : "links"}>
                    <Link to="/" onClick={() => setShow(false)}>Home</Link>
                    <Link to="/appointment" onClick={() => setShow(false)}>Appointment</Link>
                    <Link to="/about" onClick={() => setShow(false)}>About</Link>
                    {!isAuthenticated ? (
                        <>
                            <Link to="/login" onClick={() => setShow(false)}>Login</Link>
                            <Link to="/register" onClick={() => setShow(false)}>Register</Link>
                        </>
                    ) : (
                        <a onClick={handleLogout} style={{ cursor: "pointer" }}>
                            Logout
                        </a>
                    )}
                </div>
            </div>
            <div className="hamburger" onClick={() => setShow(!show)}>
                {show ? <IoMdClose /> : <GiHamburgerMenu />}
            </div>
        </nav>
    );
};

export default Navbar;