import React, { useState, useEffect, useRef } from 'react';

function formatTime(seconds) {
  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const handleStart = () => setIsRunning(true);
  const handlePause = () => setIsRunning(false);
  const handleReset = () => {
    setIsRunning(false);
    setSeconds(0);
  };

  return (
    <div style={{ textAlign: 'center', margin: '20px auto', maxWidth: 400, padding: 20, background: '#f7f7f7', borderRadius: 10 }}>
      <h2>Timer / Stopwatch</h2>
      <div style={{ fontSize: '2rem', margin: '20px 0' }}>{formatTime(seconds)}</div>
      <div>
        <button onClick={handleStart} disabled={isRunning} style={{ margin: 5, padding: '10px 20px' }}>Start</button>
        <button onClick={handlePause} disabled={!isRunning} style={{ margin: 5, padding: '10px 20px' }}>Pause</button>
        <button onClick={handleReset} style={{ margin: 5, padding: '10px 20px' }}>Reset</button>
      </div>
    </div>
  );
}

export default Timer;
