import { useState } from 'react';
import './App.css';

function App() {
  const [display, setDisplay] = useState('0');

  const handleClick = (value: string) => {
    if (display === '0' || display === 'Error') {
      setDisplay(value);
    } else {
      setDisplay(display + value);
    }
  };

  const handleClear = () => {
    setDisplay('0');
  };

  const handleCalculate = () => {
    try {
      // Replace visual 'x' with JavaScript '*' and '%' with '/' (or keep '%' for modulo)
      const expression = display.replace(/x/g, '*').replace(/%/g, '/');
      // eslint-disable-next-line no-eval
      const result = eval(expression);

      const formatted = Number(result.toFixed(6));

      setDisplay(String(formatted));
    } catch {
      setDisplay('Error');
    }
  };

  return (
    <div className="container">
      <div className="calculator">
        <h1>Mi calculadora</h1>
        
        <div className="display">
          <span className="display-label">Resultado</span>
          <div className="display-value">{display}</div>
        </div>

        <div className="buttons">
          <button className="btn clear" onClick={handleClear}>C</button>
          <button className="btn operator" onClick={() => handleClick('%')}>%</button>
          <button className="btn operator" onClick={() => handleClick('x')}>x</button>
          <button className="btn operator" onClick={() => handleClick('-')}>-</button>

          <button className="btn" onClick={() => handleClick('7')}>7</button>
          <button className="btn" onClick={() => handleClick('8')}>8</button>
          <button className="btn" onClick={() => handleClick('9')}>9</button>
          <button className="btn operator" onClick={() => handleClick('+')}>+</button>

          <button className="btn" onClick={() => handleClick('4')}>4</button>
          <button className="btn" onClick={() => handleClick('5')}>5</button>
          <button className="btn" onClick={() => handleClick('6')}>6</button>
          <button className="btn equals" onClick={handleCalculate}>=</button>

          <button className="btn" onClick={() => handleClick('1')}>1</button>
          <button className="btn" onClick={() => handleClick('2')}>2</button>
          <button className="btn" onClick={() => handleClick('3')}>3</button>
          <button className="btn zero" onClick={() => handleClick('0')}>0</button>
        </div>
      </div>
    </div>
  );
}

export default App;