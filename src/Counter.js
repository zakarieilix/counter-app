import React, { useState } from 'react';
import './Counter.css';

// Counter component using functional component with React hooks
function Counter() {
  // useState hook to manage the counter state
  // count: current value of the counter
  // setCount: function to update the counter value
  // 0: initial value of the counter
  const [count, setCount] = useState(0);

  // Function to increment the counter by 1
  const handleIncrement = () => {
    setCount(count + 1);
  };

  // Function to decrement the counter by 1
  const handleDecrement = () => {
    setCount(count - 1);
  };

  // Function to reset the counter to 0
  const handleReset = () => {
    setCount(0);
  };

  return (
    <div className="counter-container">
      {/* Display the current counter value */}
      <div className="counter-display">
        <span className="counter-number">{count}</span>
      </div>
      
      {/* Button container for all counter controls */}
      <div className="button-container">
        {/* Decrement button */}
        <button 
          className="counter-button decrement-button"
          onClick={handleDecrement}
          aria-label="Decrease counter by 1"
        >
          Decrement
        </button>
        
        {/* Reset button */}
        <button 
          className="counter-button reset-button"
          onClick={handleReset}
          aria-label="Reset counter to 0"
        >
          Reset
        </button>
        
        {/* Increment button */}
        <button 
          className="counter-button increment-button"
          onClick={handleIncrement}
          aria-label="Increase counter by 1"
        >
          Increment
        </button>
      </div>
      
      {/* Display current counter status */}
      <div className="counter-status">
        {count === 0 && <p>Counter is at zero</p>}
        {count > 0 && <p>Counter is positive: {count}</p>}
        {count < 0 && <p>Counter is negative: {count}</p>}
      </div>
    </div>
  );
}

export default Counter;
