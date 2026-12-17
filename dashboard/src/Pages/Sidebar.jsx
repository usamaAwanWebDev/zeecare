import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { TiHome } from "react-icons/ti";
import { RiLogoutBoxFill } from "react-icons/ri";
import { AiFillMessage } from "react-icons/ai";
import { GiHamburgerMenu } from "react-icons/gi";
import { FaUserDoctor } from "react-icons/fa6";
import { MdAddModerator } from "react-icons/md";
import { IoPersonAddSharp } from "react-icons/io5";
import { toast } from "react-toastify";

import { Context } from "../context/Context.jsx";
import api from "../axios.js";

const Sidebar = () => {
    const [show, setShow] = useState(false);
    const { isAuthenticated, setIsAuthenticated, setUser } =
        useContext(Context);
    const navigate = useNavigate();

    // Don't render anything on the login page or if not logged in
    if (!isAuthenticated) return null;

    const goto = (path) => {
        navigate(path);
        setShow(false);
    };

    const handleLogout = async () => {
        try {
            const { data } = await api.get("/user/admin/logout");
            toast.success(data.message);
            setIsAuthenticated(false);
            setUser(null);
            navigate("/login");
        } catch (error) {
            toast.error(error.response?.data?.message || "Logout failed");
        }
    };

    return (
        <>
            <nav className={show ? "sidebar show" : "sidebar"}>
                <div className="links">
                    <TiHome onClick={() => goto("/")} title="Home" />
                    <FaUserDoctor onClick={() => goto("/doctors")} title="Doctors" />
                    <MdAddModerator onClick={() => goto("/admin/addnew")} title="Add Admin" />
                    <IoPersonAddSharp onClick={() => goto("/doctors/addnew")} title="Add Doctor" />
                    <AiFillMessage onClick={() => goto("/message")} title="Messages" />
                    <RiLogoutBoxFill onClick={handleLogout} title="Logout" />
                </div>
            </nav>

            <div className="wrapper">
                <GiHamburgerMenu
                    className="hamburger"
                    onClick={() => setShow(!show)}
                />
            </div>
        </>
    );
};

export default Sidebar;