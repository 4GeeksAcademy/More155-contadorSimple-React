import React, { useEffect, useState } from "react";

function SecondsCounter() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval); 
  }, []);

  return (
    <div className="seconds-counter">
      <div className="counter-box">
         <i className="fa-regular fa-clock" />
      </div>
      {String(seconds).padStart(6, "0").split("").map((digit, index) => (
        <div key={index} className="counter-box">
          {digit}
        </div>
      ))}
    </div>
  );
}

export default SecondsCounter;
