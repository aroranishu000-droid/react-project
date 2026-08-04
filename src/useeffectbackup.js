import { useState, useEffect } from "react";

function App() {
  const [data, setData] = useState(0);
  const [count, setCount] = useState(10);

  // Runs only once when the component loads
  useEffect(() => {
    console.log("useEffect called 1 (Runs only once)");
  }, []);

  // Runs after every render
  useEffect(() => {
    console.log("useEffect called 2 (Runs after every render)");
  });

  // Runs only when 'data' changes
  useEffect(() => {
    console.log("useEffect called for data");

    if (data > 20) {
      alert("Data reached more than 20");
      setData(0);
    }
  }, [data]);

  console.log("Component Re-render");

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "50px",
        fontFamily: "Arial",
      }}
    >
      <h1>useEffect Demo</h1>

      <hr />

      <h2>Data : {data}</h2>
      <h2>Count : {count}</h2>

      <br />

      <button
        onClick={() => setData(data + 1)}
        style={{
          padding: "10px 20px",
          marginRight: "10px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Increment Data
      </button>

      <button
        onClick={() => setCount(count + 1)}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Increment Count
      </button>
    </div>
  );
}

export default App;