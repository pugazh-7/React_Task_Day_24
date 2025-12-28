import { useEffect, useState } from "react";

function TimerStop() {
  const [time, setTime] = useState(0);

  useEffect(() => {
    let interval = setInterval(() => {
      setTime((prev) => {
        // 50 vandha stop pannitu 10-la start
        if (prev === 50) {
          return 1;
        }
        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>TimerStop</h1>
      <h2>{time}</h2>
    </div>
  );
}

export default TimerStop;
