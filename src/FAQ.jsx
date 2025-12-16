import React, { useState } from "react";

const faqData = [
  {
    question: "Where is the nearest GoMechanic Workshop from my location in NewYork?",
    answer:
      "GoMechanic has 25+ fully equipped workshops across NewYork, from Andheri to Powai. So wherever you stay, you’ll always find one close by. The easiest way is to check our website or app."
  },
  {
    question: "What are the charges for a basic GoMechanic car service in NewYork?",
    answer:
      "Basic car service prices depend on the car model and service type. Prices usually start from affordable ranges and are clearly shown before booking."
  },
  {
    question: "How to book my car service with GoMechanic in NewYork?",
    answer:
      "You can book car service directly through the GoMechanic website or mobile app by selecting your city, car model, and service."
  },
  {
    question: "Why should I choose GoMechanic for my car service in NewYork?",
    answer:
      "GoMechanic offers transparent pricing, trained mechanics, genuine spare parts, and doorstep pickup & drop services."
  },
  {
    question: "How is GoMechanic different from other similar services available in NewYork?",
    answer:
      "GoMechanic provides standardized service quality, digital tracking, upfront pricing, and warranty-backed repairs."
  },
  {
    question: "Where can I book my car service in NewYork with GoMechanic?",
    answer:
      "Bookings can be done through the official GoMechanic website or the GoMechanic mobile application."
  },
  {
    question: "What type of car service do you offer in NewYork?",
    answer:
      "Services include periodic maintenance, denting & painting, battery replacement, tyre care, inspections, and more."
  }
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="faq-container">
      <h2 className="faq-title">Common Car Service Questions In NewYork</h2>

      {faqData.map((item, index) => (
        <div className="faq-item" key={index}>
          <div
            className="faq-question"
            onClick={() => toggleFAQ(index)}
          >
            <span>{item.question}</span>
            <span className={`arrow ${activeIndex === index ? "open" : ""}`}>
              ▼
            </span>
          </div>

          {activeIndex === index && (
            <div className="faq-answer">{item.answer}</div>
          )}
        </div>
      ))}
    </div>
  );
};

export default FAQ;
