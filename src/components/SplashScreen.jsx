import React from "react";
import "./SplashScreen.css";


export default function SplashScreen({ fadeOut }) {
  return (
    <div className={`splash-screen${ fadeOut ? "fade-out" : "" }`}>
      <h1>Blindspot</h1>
      <p>Protect what matters.</p>
    </div>
  );
}
