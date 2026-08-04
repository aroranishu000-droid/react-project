import React, { useState, useMemo } from "react";

function App() {

const [count, setCount] = useState(0);

function multiply(a,b){

  console.log("log executed");
  return (a*b)
}

//const result=multiply(10,20);
const result=useMemo(()=>{
  return multiply(10,20);
},[]);

  return (
    <div>
      <h2>Count: {result}</h2>
      <h2>result: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}

export default App;