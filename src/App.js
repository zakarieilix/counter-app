import React from 'react';
import Counter from './Counter';
import './App.css';

// Main App component that renders the Counter
function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>React Counter App</h1>
        <Counter />
      </header>
    </div>
  );
}

export default App;
