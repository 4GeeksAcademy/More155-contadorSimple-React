import React from 'react'
import ReactDOM from 'react-dom/client'

//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"

// index.css'
import '../styles/index.css'

// components
import Countdown from './components/Countdown';

const root = ReactDOM.createRoot(document.getElementById("root"));

let seconds = 0;
setInterval(() => {
  seconds++;
  root.render(
    <React.StrictMode>
      <Countdown seconds={seconds} />
    </React.StrictMode>
  );
}, 1000);
