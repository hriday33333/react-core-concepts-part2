import { useEffect, useState } from "react";

export default function AutoCounter() {
  const [count, setCount] = useState(0);
  const [isRunning, setIsRunning] = useState(true); // counter চালু আছে কিনা

  useEffect(() => {
    if (!isRunning) return; // stop হলে interval বন্ধ থাকবে

    const timer = setInterval(() => {
      setCount((c) => c + 1);
    }, 1000);

    return () => clearInterval(timer); // clean up
  }, [isRunning]); // isRunning change হলে effect আবার চলবে

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>⏱ Count: {count}</h2>
      <button onClick={() => setIsRunning(true)}>Start</button>
      <button onClick={() => setIsRunning(false)} style={{ marginLeft: "10px" }}>
        Stop
      </button>
    </div>
  );
}
