import { useEffect, useState } from "react";

function Timer() {
  const [time, setTime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => {
        if (prev === 10) {
          return 1; 
        }
        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-amber-500 h-100 p-5" style={{ textAlign: "center", marginTop: "50px" }}>
        <div>Timer</div>
      <h1>{time}</h1>
    </div>
  );
}

export default Timer;
