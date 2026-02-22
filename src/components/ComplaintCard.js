import React, { useState } from "react";

export default function ComplaintCard({ data, updateStatus }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="admin-card">
      <h3>{data.title}</h3>
      <p>Category: {data.category}</p>
      <p>Status: {data.status}</p>
      <p>Date: {data.date}</p>

      <button onClick={() => setOpen(!open)}>
        {open ? "Hide Details" : "View Details"}
      </button>

      {open && (
        <div className="modal">
          <p><b>User:</b> {data.user}</p>
          <p><b>Description:</b> {data.desc}</p>

          {data.image && (
            <img src={data.image} alt="complaint" className="preview" />
          )}

          {data.location && (
            <p>
              <b>Location:</b> {data.location.lat}, {data.location.lng}
            </p>
          )}

          <select
            defaultValue={data.status}
            onChange={(e) => updateStatus(data.id, e.target.value)}
          >
            <option>Open</option>
            <option>In Progress</option>
            <option>Resolved</option>
          </select>
        </div>
      )}
    </div>
  );
}
