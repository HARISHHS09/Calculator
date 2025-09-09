import React, { useState } from 'react';
import './app.css';

function App() {
  // useState hook to store and update the calculator's display
  const [result, setResult] = useState("");

  // Handles button clicks
  const handleClick = (e) => {
    // Append the clicked button's value to the result string
    setResult(result.concat(e.target.name));
  }

  // Clears the display
  const clear = () => {
    setResult("");
  }

  // Calculates the result using eval()
  // NOTE: eval() is generally not recommended due to security risks,
  // but it's used here for simplicity in this small, controlled project.
  const calculate = () => {
    try {
      setResult(eval(result).toString());
    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      setResult("Error");
    }
  }

    const backspace = () => {
    // Removes the last character from the result string
    setResult(result.slice(0, -1)); 
  }


  return (
    <div className="container">
      <form>
        <input type="text" value={result} readOnly />
      </form>

      <div className="keypad">
        <button className="highlight" onClick={clear} id="clear">Clear</button>
        <button className="highlight" onClick={backspace} id="backspace">DEL</button> 
        <button className="highlight" name="/" onClick={handleClick}>/</button>
        <button name="7" onClick={handleClick}>7</button>
        <button name="8" onClick={handleClick}>8</button>
        <button name="9" onClick={handleClick}>9</button>
        <button className="highlight" name="*" onClick={handleClick}>*</button>
        <button name="4" onClick={handleClick}>4</button>
        <button name="5" onClick={handleClick}>5</button>
        <button name="6" onClick={handleClick}>6</button>
        <button className="highlight" name="-" onClick={handleClick}>-</button>
        <button name="1" onClick={handleClick}>1</button>
        <button name="2" onClick={handleClick}>2</button>
        <button name="3" onClick={handleClick}>3</button>
        <button className="highlight" name="+" onClick={handleClick}>+</button>
        <button name="0" onClick={handleClick}>0</button>
        <button name="." onClick={handleClick}>.</button>
        <button className="highlight" onClick={calculate} id="result">=</button>
      </div>
    </div>
  );
}

export default App;