import React, { useState } from "react";
import AdminDashboard from './pages/AdminDashboard';  // check exact name
import LodgeComplaint from './pages/LogeComplaint';   // notice typo: LogeComplaint.js
import './style.css';   // your file is style.css, not styles.css


function App() {
  const [page, setPage] = useState("user");

  return (
    <div className="container">
      <nav className="navbar">
        <button onClick={() => setPage("user")}>Lodge Complaint</button>
        <button onClick={() => setPage("admin")}>Admin Dashboard</button>
      </nav>

      {page === "user" && <LodgeComplaint />}
      {page === "admin" && <AdminDashboard />}
    </div>
  );
}

export default App;
