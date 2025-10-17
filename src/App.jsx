import { useState, useEffect } from "react";
import SplashScreen from "./components/SplashScreen";
import MainWindow from "./components/MainWindow";
import "./App.css";

function App() {
  const [loading, setLoading] = useState(true);
  const [fadeOut, setFadeOut] = useState(true);

  useEffect(() => {
    const splashDuration = 1500;
    const fadeDuration = 500;

    const timer1 = setTimeout(() => {
      setFadeOut(true);
    }, splashDuration);

    const timer2 = setTimeout(() => {
      setLoading(false);
    }, splashDuration + fadeDuration);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);
  return (
    <div className="app">
      {loading ? <SplashScreen fadeOut={fadeOut} /> : <MainWindow />}
    </div>
  );
}

export default App;
