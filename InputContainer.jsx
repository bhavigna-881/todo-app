import React from "react";

function InputContainer({ inputVal, writeTodo, addTodo }) {
  return (
    <div className="input-container">
      <input
        type="text"
        placeholder="Enter Your Todo..."
        value={inputVal}
        onChange={writeTodo}
        onKeyDown={(e) => e.key === "Enter" && addTodo()}
      />
      <button onClick={addTodo}>+</button>
    </div>
  );
}

export default InputContainer;

