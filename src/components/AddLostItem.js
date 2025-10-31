import React, { useState } from "react";
import axios from "axios";

function AddLostItem() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dateLost, setDateLost] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:4000/api/lostfound", {
        title, description, dateLost
      });
      setMessage(res.data.message || "Item reported!");
      setTitle(""); setDescription(""); setDateLost("");
    } catch (error) {
      setMessage("Error reporting item!");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Report Lost Item</h2>
      {message && <p>{message}</p>}
      <div>
        <label>Title: <input required value={title} onChange={e => setTitle(e.target.value)} /></label>
      </div>
      <div>
        <label>Description: <textarea required value={description} onChange={e => setDescription(e.target.value)} /></label>
      </div>
      <div>
        <label>Date Lost: <input type="date" required value={dateLost} onChange={e => setDateLost(e.target.value)} /></label>
      </div>
      <button type="submit">Report</button>
    </form>
  );
}

export default AddLostItem;
