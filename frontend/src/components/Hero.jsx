import React from "react";

const Hero = ({ title, imageUrl, alt = "hero" }) => {
    return (
        <section className="container hero">
            <div className="banner">
                <h1>{title}</h1>
                <p>
                    Your health is our priority. Book your appointment with our
                    trusted specialists today.
                </p>
            </div>
            <div className="banner">
                <img
                    src={imageUrl}
                    alt={alt}
                    className="animated-image"
                    style={{ maxWidth: "100%" }}
                />
            </div>
        </section>
    );
};

export default Hero;