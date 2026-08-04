import { useState } from "react";

function App() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  const [c, setC] = useState(0);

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
    } 
    else {
      setC(a % b);
    }
  }
  return (
   <div>
 
   Enter First Value
   <input type="text" onChange={(event)=>setA(Number (event. target.value))}/>
   <br/> <br/>

   Enter Second Value
   <input type="text" onChange={(event)=>setB(Number (event. target.value))}/>
   <br/> <br/>

   Result
  <input type="text" value={c}readOnly/>
  <br/> <br/> 
  
<button onClick={showAdd}>sum</button>
<button onClick={showSub}>subtract</button>
<button onClick={showMul}>Multiply</button>
<button onClick={showDiv}>Divide</button>
<button onClick={showMod}>Mod</button>

<br/> <br/> 

  </div>

  );

}

export default App;