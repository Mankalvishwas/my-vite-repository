import React, { useEffect, useState } from "react";
import axios from "axios";
import LostItem from "./LostItem";

function LostItemList() {
  const [items, setItems] = useState([]);

  const fetchItems = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/lostfound");
      setItems(res.data);
    } catch (error) {
      setItems([]);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  return (
    <div>
      <h2>Reported Lost Items</h2>
      {items.length === 0 ? (
        <p>No items found.</p>
      ) : (
        items.map(item => <LostItem key={item._id || item.id} item={item} refresh={fetchItems} />)
      )}
    </div>
  );
}

export default LostItemList;
