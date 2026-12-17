import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="container">
            <hr />
            <div className="content">
                <div>
                    <img src="/logo.png" alt="Zee Care" className="logo-img" />
                </div>
                <div>
                    <h4>Quick Links</h4>
                    <ul style={{ listStyle: "none" }}>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/appointment">Appointment</Link></li>
                        <li><Link to="/about">About Us</Link></li>
                    </ul>
                </div>
                <div>
                    <h4>Contact</h4>
                    <ul style={{ listStyle: "none" }}>
                        <li><span>Address:</span> Lahore, Pakistan</li>
                        <li><span>Phone:</span> +92 300 0000000</li>
                        <li><span>Email:</span> support@zeecare.com</li>
                    </ul>
                </div>
                <div>
                    <h4>Follow Us</h4>
                    <div>
                        <FaFacebookF />
                        <FaInstagram />
                        <FaTwitter />
                        <FaLinkedinIn />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;