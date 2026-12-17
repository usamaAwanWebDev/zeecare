import React from "react";

const Biography = ({ imageUrl, alt = "about" }) => {
    return (
        <section className="container biography">
            <div className="banner">
                <img src={imageUrl} alt={alt} style={{ maxWidth: "100%" }} />
            </div>
            <div className="banner">
                <p>Who We Are</p>
                <h3>Zee Care Medical Institute</h3>
                <p>
                    Zee Care Medical Institute is a leading healthcare provider
                    committed to delivering compassionate, expert care to every
                    patient. Our team of experienced doctors and staff work
                    tirelessly to ensure your well-being.
                </p>
                <p>
                    From routine check-ups to specialised treatment, we offer a
                    full range of medical services under one roof.
                </p>
            </div>
        </section>
    );
};

export default Biography;