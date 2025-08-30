import React from "react";
import Todo from "./Todo.jsx";

function TodoContainer({ todos, delTodo }) {
  return (
    <div className="box">
      {todos.map((todo) => (
        <Todo
          key={todo.id}
          inputVal={todo.text}
          deltodo={() => delTodo(todo.id)}
        />
      ))}
    </div>
  );
}

export default TodoContainer;

