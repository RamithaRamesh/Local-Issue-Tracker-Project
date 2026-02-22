import React, { useState, useEffect } from "react";
import ComplaintCard from '../components/ComplaintCard';

export default function AdminDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [filterCategory, setFilterCategory] = useState("");
  const [filterStatus, setFilterStatus] = useState("");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("complaints")) || [];
    setComplaints(data);
  }, []);

  // Update status
  const updateStatus = (id, newStatus) => {
    const updated = complaints.map((c) =>
      c.id === id ? { ...c, status: newStatus } : c
    );
    setComplaints(updated);
    localStorage.setItem("complaints", JSON.stringify(updated));
  };

  const filtered = complaints
    .filter((c) => !filterCategory || c.category === filterCategory)
    .filter((c) => !filterStatus || c.status === filterStatus)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div>
      <h2>Admin Dashboard</h2>

      {/* Filters */}
      <div className="filters">
        <select onChange={(e) => setFilterCategory(e.target.value)}>
          <option value="">All Categories</option>
          <option>Pothole</option>
          <option>Electricity</option>
          <option>Road Accident</option>
        </select>

        <select onChange={(e) => setFilterStatus(e.target.value)}>
          <option value="">All Status</option>
          <option>Open</option>
          <option>In Progress</option>
          <option>Resolved</option>
        </select>
      </div>

      {/* Complaint List */}
      {filtered.map((c) => (
        <ComplaintCard key={c.id} data={c} updateStatus={updateStatus} />
      ))}

      {filtered.length === 0 && <p>No complaints found.</p>}
    </div>
  );
}
