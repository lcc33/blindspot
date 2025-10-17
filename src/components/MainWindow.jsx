import React from "react";
import "./MainWindow.css";
import { invoke } from "@tauri-apps/api/core";

export default function MainWindow() {
  const handleAddmMask = async () => {
    try {
      const response = await invoke("add_mask", { maskType: "black" });
      console.log(response);
      alert(response);
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div className="main-window">
      <h2>Blindspot</h2>
      <button onClick={handleAddmMask}>Add Mask</button>
      <ul>
        <li>Blackout - Top Right</li>
        <li>Blur - Bottom Left</li>
      </ul>
      <button>Settings </button>
    </div>
  );
}
