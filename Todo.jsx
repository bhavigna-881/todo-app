import React, { useState } from "react";

function Todo({ inputVal, deltodo }) {
  const [completed, setCompleted] = useState(false);

  return (
    <div className={`todos ${completed ? "completed" : ""}`}>
      <span>{inputVal}</span>
      <div className="actions">
        <input
          type="checkbox"
          checked={completed}
          onChange={() => setCompleted(!completed)}
        />
        <button onClick={deltodo}>Delete</button>
      </div>
    </div>
  );
}

export default Todo;


