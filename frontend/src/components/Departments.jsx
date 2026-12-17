import React from "react";

const departmentsArray = [
    {
        name: "Pediatrics",
        imageUrl: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=600&q=80",
    },
    {
        name: "Orthopedics",
        imageUrl: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80",
    },
    {
        name: "Cardiology",
        imageUrl: "https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?w=600&q=80",
    },
    {
        name: "Neurology",
        imageUrl: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=80",
    },
    {
        name: "Oncology",
        imageUrl: "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=600&q=80",
    },
    {
        name: "Radiology",
        imageUrl: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=600&q=80",
    },
    {
        name: "Physical Therapy",
        imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80",
    },
    {
        name: "Dermatology",
        imageUrl: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&q=80",
    },
    {
        name: "ENT",
        imageUrl: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=600&q=80",
    },
];

const Departments = () => {
    return (
        <section className="container departments">
            <h2>Departments</h2>
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                    gap: "20px",
                }}
            >
                {departmentsArray.map((dep, index) => (
                    <div
                        className="card"
                        key={index}
                        style={{ minHeight: "260px", margin: 0 }}
                    >
                        <img src={dep.imageUrl} alt={dep.name} />
                        <div className="depart-name">{dep.name}</div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Departments;