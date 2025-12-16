import React from "react";


const services = [
  { title: "Car Services", icon: "🚗" },
  { title: "AC Service & Repair", icon: "❄️" },
  { title: "Batteries", icon: "🔋" },
  { title: "Tyres & Wheel Care", icon: "🛞" },
  { title: "Denting & Painting", icon: "🛠️" },
  { title: "Detailing Services", icon: "✨" },
  { title: "Car Spa & Cleaning", icon: "🧼" },
  { title: "Car Inspections", icon: "📋", isNew: true },
  { title: "Windshields & Lights", icon: "💡" },
  { title: "Suspension & Fitments", icon: "🔧" },
  { title: "Clutch & Body Parts", icon: "⚙️", isNew: true },
  { title: "Insurance Claims", icon: "🛡️" }
];

const RideGrid = () => {
  return (
    <div className="services-container">
      {services.map((service, index) => (
        <div className="service-card" key={index}>
          {service.isNew && <span className="new-badge">New</span>}

          <div className="icon">{service.icon}</div>
          <p className="title">{service.title}</p>
        </div>
      ))}
    </div>
  );
};

export default RideGrid;
