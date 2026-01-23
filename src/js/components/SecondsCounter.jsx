function SecondsCounter({ seconds }) {
  const str = seconds.toString().padStart(6, "0");

  return (
    <div className="seconds-counter">
      <i className="fa-regular fa-clock"></i>
      {str.split("").map((digit, index) => (
        <div key={index} className="counter-box">
          {digit}
        </div>
      ))}
    </div>
  );
}

export default SecondsCounter;
