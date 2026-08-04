import "./App.css";
import { useState } from "react";
import Button from "react-bootstrap/Button";

function App() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [c, setC] = useState("");
  const [flag, setFlag] = useState(true);

  function showAdd() {
    setC(a + b);
  }

  function showSub() {
    setC(a - b);
  }

  function showMul() {
    setC(a * b);
  }

  function showDiv() {
    if (b === 0) {
      alert("Division by zero is not allowed");
    }
     else {
      setC(a / b);
    }
}

  function showMod() {
    if (b === 0) {
      alert("Mod by zero is not allowed");
    } else {
      setC(a % b);
    }
  }

  function toggleForm() {
    setFlag(!flag);
  }

  return (
    <div>
      <Button variant="success"  onClick={toggleForm}>
        {flag ? "Hide Calculator":"Show Calculator"}
      </Button>

      <br />
      <br />
      <br />
      <br />

      {flag && (
        <div>
         

         Enter First Value
          <input type="text" onChange={(e) => setA(Number(e.target.value))} />
        

          <br />
          <br />

        Enter Second Value
          <input type="text"  onChange={(e) => setB(Number(e.target.value))} />

          <br />
          <br />

          Result
          <input type="text"value={c} readOnly />

          <br />
          <br />

          <Button variant="success" onClick={showAdd}>Add</Button>{" "}
          <Button variant="primary" onClick={showSub}>Subtract </Button>{" "}
          <Button variant="warning" onClick={showMul}> Multiply </Button>{" "}
          <Button variant="danger" onClick={showDiv}>Divide </Button>{" "}
          <Button variant="secondary" onClick={showMod}>Mod</Button>{" "}
       
        </div>
      )}
    </div>
  );
}

export default App;