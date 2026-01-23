function SecondsCounter() {
  return (
    <div className="seconds-counter">
      <i className="fa-regular fa-clock"></i>
      <div className="counter-box" id="d0">0</div>
      <div className="counter-box" id="d1">0</div>
      <div className="counter-box" id="d2">0</div>
      <div className="counter-box" id="d3">0</div>
      <div className="counter-box" id="d4">0</div>
      <div className="counter-box" id="d5">0</div>
    </div>
  );
}

let seconds = 0;
setInterval(() => {
  seconds += 1;
  const str = seconds.toString().padStart(6, "0");
  document.getElementById("d0").textContent = str[0];
  document.getElementById("d1").textContent = str[1];
  document.getElementById("d2").textContent = str[2];
  document.getElementById("d3").textContent = str[3];
  document.getElementById("d4").textContent = str[4];
  document.getElementById("d5").textContent = str[5];
}, 1000);

export default SecondsCounter;