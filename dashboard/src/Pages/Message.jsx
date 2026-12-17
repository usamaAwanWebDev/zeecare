import { useContext, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { toast } from "react-toastify";

import { Context } from "../context/Context.jsx";
import api from "../axios.js";

const Message = () => {
    const { isAuthenticated } = useContext(Context);
    const [messages, setMessages] = useState([]);

    useEffect(() => {
        const fetchMessages = async () => {
            try {
                const { data } = await api.get("/message/getall");
                setMessages(data.messages || []);
            } catch (error) {
                console.error("Error fetching messages:", error);
                toast.error(error.response?.data?.message || "Failed to load messages");
            }
        };
        fetchMessages();
    }, []);

    if (!isAuthenticated) return <Navigate to="/login" replace />;

    return (
        <section className="page messages">
            <h1>Messages</h1>
            <div className="banner">
                {messages.length > 0 ? (
                    messages.map((msg) => (
                        <div className="card" key={msg._id}>
                            <div className="details">
                                <p>First Name: <span>{msg.firstName}</span></p>
                                <p>Last Name: <span>{msg.lastName}</span></p>
                                <p>Email: <span>{msg.email}</span></p>
                                <p>Phone: <span>{msg.phone}</span></p>
                                <p>Message: <span>{msg.message}</span></p>
                                <p>
                                    Received:{" "}
                                    <span>
                                        {new Date(msg.createdAt).toLocaleString()}
                                    </span>
                                </p>
                            </div>
                        </div>
                    ))
                ) : (
                    <h1>No Messages</h1>
                )}
            </div>
        </section>
    );
};

export default Message;