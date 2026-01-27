import SecondsCounter from "./SecondsCounter";

let inputValue = "";
let countdownStart = null;
let startSeconds = null;

let isPaused = false;
let pausedAtSeconds = null;
let paused = 0;

let previousRemaining = null;

function Countdown({ seconds }) {
  const isCountdownActive = countdownStart !== null;

  let elapsed;

  if (!isCountdownActive) {
    elapsed = seconds;
  } else if (isPaused) {
    elapsed = paused;
  } else {
    elapsed = seconds - startSeconds;
  }

  const remaining = isCountdownActive
    ? Math.max(countdownStart - elapsed, 0)
    : seconds;

  if (
    isCountdownActive &&
    remaining === 0 &&
    previousRemaining !== 0
  ) {
    alert("Time’s up!");
  }

  previousRemaining = remaining;

  const handleInputChange = (e) => {
    inputValue = e.target.value;
  };

  const handleStart = () => {
    countdownStart = Number(inputValue);
    startSeconds = seconds;
    isPaused = false;
    pausedElapsed = 0;
    previousRemaining = null;
  };

  const handlePause = () => {
    if (!isPaused && isCountdownActive) {
      isPaused = true;
      pausedAtSeconds = seconds;
      paused = seconds - startSeconds;
    }
  };

  const handleResume = () => {
    if (isPaused) {
      startSeconds = seconds - paused; 
      isPaused = false;
    }
  };

  const handleReset = () => {
    countdownStart = null;
    startSeconds = null;
    inputValue = "";
    isPaused = false;
    paused = 0;
    previousRemaining = null;
  };

  return (
    <div className="text-center">
      <div className="d-flex gap-2 mb-3">
        <input
          type="number"
          className="form-control"
          placeholder="Enter seconds"
          onChange={handleInputChange}
          disabled={isCountdownActive}
        />

        <button className="btn btn-success" onClick={handleStart}>
          Start
        </button>
      </div>

      <div className="d-flex justify-content-center gap-2 mb-3">
        <button className="btn btn-warning" onClick={handlePause}>
          Pause
        </button>

        <button className="btn btn-info" onClick={handleResume}>
          Resume
        </button>

        <button className="btn btn-danger" onClick={handleReset}>
          Reset
        </button>
      </div>

      <SecondsCounter seconds={remaining} />
    </div>
  );
}

export default Countdown;
