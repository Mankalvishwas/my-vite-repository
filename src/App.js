
import React from "react";
import LostItemList from "./components/LostItemList";
import AddLostItem from "./components/AddLostItem";

function App() {
  return (
    <div style={{ maxWidth: 600, margin: "2rem auto" }}>
      <h1>Lost & Found Portal</h1>
      <AddLostItem />
      <LostItemList />
    </div>
  );
}

export default App;

