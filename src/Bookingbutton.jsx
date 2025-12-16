import React from "react";
import { Link } from "react-router-dom";

const Bookingbutton = () => {
//   const handleNewWindow = () => {
//     window.open("/book", "_blank");
  // };

  return (
    <div className="container" style={{ textAlign: "center", marginTop: "100px" }}>
      <Link to='/bookingform'> 
      <button className="book-btn">
      Book Appointment
    </button>
      </Link>
      
    </div>
  );
};

export default Bookingbutton;
