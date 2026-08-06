import React from "react";

function Child({ showMessage }) {
  console.log("Child Rendered");

  return (
    <button onClick={showMessage}>
      Click Me
    </button>
  );
}

export default React.memo(Child);