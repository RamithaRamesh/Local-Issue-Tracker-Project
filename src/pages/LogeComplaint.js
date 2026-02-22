import React, { useState } from "react";

const categories = ["Pothole", "Electricity", "Road Accident"];

export default function LodgeComplaint() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [location, setLocation] = useState(null);

  // Fetch live location
  const fetchLocation = () => {
    navigator.geolocation.getCurrentPosition((pos) => {
      setLocation({
        lat: pos.coords.latitude,
        lng: pos.coords.longitude,
      });
    });
  };

  const submitComplaint = () => {
    if (!title || !desc) {
      alert("Title & Description are required!");
      return;
    }

    const complaints = JSON.parse(localStorage.getItem("complaints")) || [];

    complaints.push({
      id: Date.now(),
      title,
      desc,
      category,
      image: preview,
      location,
      status: "Open",
      date: new Date().toLocaleString(),
      user: "John Doe",
    });

    localStorage.setItem("complaints", JSON.stringify(complaints));

    alert("Complaint submitted!");
    window.location.reload();
  };

  return (
    <div className="card">
      <h2>Lodge a Complaint</h2>

      <input
        className="input"
        placeholder="Complaint Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="textarea"
        placeholder="Description"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />

      <select
        className="input"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        {categories.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>

      <input
        type="file"
        onChange={(e) => {
          const file = e.target.files[0];
          setImage(file);
          setPreview(URL.createObjectURL(file));
        }}
      />

      {preview && <img src={preview} alt="preview" className="preview" />}

      <button onClick={fetchLocation}>Auto Fetch Location</button>

      {location && (
        <p>
          📍 Lat: {location.lat}, Lng: {location.lng}
        </p>
      )}

      <button className="btn" onClick={submitComplaint}>
        Submit Complaint
      </button>
    </div>
  );
}
