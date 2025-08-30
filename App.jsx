import "./App.css";
import React, { useState } from "react";
import InputContainer from "./components/InputContainer";
import TodoContainer from "./components/TodoContainer";

function App() {
  const [inputVal, setInputVal] = useState("");
  const [addVal, setaddVal] = useState([]); // array of todo objects

  // typing in input
  function writetodo(e) {
    setInputVal(e.target.value);
  }

  // add todo
  function addTodo() {
    if (inputVal.trim() !== "") {
      setaddVal((prevTodos) => [
        ...prevTodos,
        { id: Date.now(), text: inputVal.trim() },
      ]);
      setInputVal(""); // clears input
    }
  }

  // delete todo by ID
  function delTodo(id) {
    setaddVal((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  }

  return (
    <main>
      <h1>To Do List</h1>
      <InputContainer
        inputVal={inputVal}
        writeTodo={writetodo}
        addTodo={addTodo}
      />
      <TodoContainer todos={addVal} delTodo={delTodo} />
    </main>
  );
}

export default App;
                                 