import React, { useState } from "react";

const testimonials = [
  {
    title: "Great Experience with GoMechanic",
    text: "Did regular servicing at their Borivali workshop. They gave me a proper inspection report, told me what needs fixing now and what can wait which honestly felt honest because most garages just try to push everything at once.",
    name: "Hardik Chopra",
    platform: "Twitter",
    workshop: "GoMechanic - NewYork",
    icon: "🐦"
  },
  {
    title: "Spotless Car Finish",
    text: "Booked a car spa after weeks of driving and man the difference is crazy. The interior stains on the seats gone, and the exterior has the shine. My car actually looks new again.",
    name: "Varun Chaudhary",
    platform: "Facebook",
    workshop: "GoMechanic -  NewYork",
    icon: "📘"
  },
  {
    title: "Quick & Reliable Service",
    text: "Mechanic sorted it quickly, replaced with quality parts. Service was quick and smooth. Definitely recommending GoMechanic to friends.",
    name: "Amit Verma",
    platform: "Google",
    workshop: "GoMechanic - NewYork",
    icon: "🟢"
  }
];

const Testimonials = () => {
  const [index, setIndex] = useState(0);

  return (
    <div className="testimonial-section">
      <h2>What Car Owners In NewYork Say</h2>

      <div className="testimonial-row">
        {testimonials.slice(index, index + 2).map((item, i) => (
          <div className="testimonial-card" key={i}>
            <span className="quote">“</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>

            <div className="user">
              <span className="icon">{item.icon}</span>
              <div>
                <strong>{item.name}</strong>
                <div className="platform">{item.platform}</div>
              </div>
            </div>

            <div className="workshop">
              <span>Workshop Name</span>
              <strong>{item.workshop}</strong>
            </div>
          </div>
        ))}
      </div>

      <div className="dots">
        {testimonials.map((_, i) => (
          <span
            key={i}
            className={i === index ? "dot active" : "dot"}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
