import React, { useState, useEffect } from 'react'; // Step 3.1 & 4.1: Importing Hooks

function App() {
  // --- Step 3.2: Initialize State ---
  // count: the current value
  // setCount: the function to update that value
  const [count, setCount] = useState(0); 

  // --- Step 4.2 & 4.3: useEffect Hook ---
  useEffect(() => {
    // This side effect updates the browser tab title
    document.title = `Count is ${count}`;
    
    console.log("Effect triggered: Document title updated.");

    // The [count] array tells React to only run this if 'count' changes
  }, [count]); 

  // --- Step 3.3: Event Handlers ---
  const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleDecrement = () => {
    setCount(count - 1);
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'Arial' }}>
      {/* Step 2.2: UI Structure */}
      <h1>React Hooks Lab</h1>
      
      <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '10px', display: 'inline-block' }}>
        {/* Step 5.1: Connect State to UI */}
        <h2>Current Count: {count}</h2>
        
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <button onClick={handleIncrement} style={btnStyle}>Increase</button>
          <button onClick={handleDecrement} style={btnStyle}>Decrease</button>
          <button onClick={handleReset} style={{ ...btnStyle, backgroundColor: '#ff4d4d' }}>Reset</button>
        </div>
      </div>

      <p style={{ marginTop: '20px', color: '#666' }}>
        Check the <strong>Browser Tab Title</strong> to see useEffect in action!
      </p>
    </div>
  );
}

// Simple styling object for readability
const btnStyle = {
  padding: '10px 20px',
  fontSize: '16px',
  cursor: 'pointer',
  borderRadius: '5px',
  border: 'none',
  backgroundColor: '#4CAF50',
  color: 'white'
};

export default App;