import React from "react";
import "./Admin.css";

const bookings = [
  {
    id: 1,
    name: "Kalyan",
    phone: "9876543210",
    vehicle: "Hyundai",
    service: "Car Service",
    date: "2025-12-20",
    status: "Pending"
  },
  {
    id: 2,
    name: "Amit",
    phone: "9123456780",
    vehicle: "Honda",
    service: "Battery Replacement",
    date: "2025-12-18",
    status: "Approved"
  }
];

const AdminDashboard = ({ onLogout }) => {
  return (
    <div className="admin-dashboard">
      {/* Header */}
      <div className="admin-header">
        <h2>Admin Dashboard</h2>
        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </div>

      <p className="subtitle">Service Bookings</p>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Vehicle</th>
            <th>Service</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {bookings.map((b) => (
            <tr key={b.id}>
              <td>{b.name}</td>
              <td>{b.phone}</td>
              <td>{b.vehicle}</td>
              <td>{b.service}</td>
              <td>{b.date}</td>
              <td>
                <span className={`status ${b.status.toLowerCase()}`}>
                  {b.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;
