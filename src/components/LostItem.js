import React from "react";
import axios from "axios";

function LostItem({ item, refresh }) {
  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:4000/api/lostfound/${item._id || item.id}`);
      refresh();
    } catch (error) {
      alert("Error deleting item!");
    }
  };

  return (
    <div style={{ border: "1px solid #ccc", margin: "1rem 0", padding: "1rem" }}>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
      <p><b>Date Lost:</b> {item.dateLost?.slice(0, 10)}</p>
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}

export default LostItem;
