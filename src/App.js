import { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");

  const press = (value) => {
    setInput(input + value);
  };

  const clear = () => {
    setInput("");
  };

  const equal = () => {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
  };

  return (
    <div className="calc-box">
      <h2>Simple Calculator</h2>

      <input type="text" value={input} readOnly />

      <div className="btns">
        <button onClick={clear}>C</button>
        <button onClick={() => press("/")}>/</button>
        <button onClick={() => press("")}></button>
        <button onClick={() => press("-")}>-</button>

        <button onClick={() => press("7")}>7</button>
        <button onClick={() => press("8")}>8</button>
        <button onClick={() => press("9")}>9</button>
        <button onClick={() => press("+")}>+</button>

        <button onClick={() => press("4")}>4</button>
        <button onClick={() => press("5")}>5</button>
        <button onClick={() => press("6")}>6</button>
        <button onClick={equal}>=</button>

        <button onClick={() => press("1")}>1</button>
        <button onClick={() => press("2")}>2</button>
        <button onClick={() => press("3")}>3</button>
        <button onClick={() => press(".")}>.</button>

        <button className="zero" onClick={() => press("0")}>0</button>
      </div>
    </div>
  );
}

export default App;