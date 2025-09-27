"use client";

import { useEffect, useState } from "react";

export default function CSR() {
  const [todo, setTodo] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos/1")
      .then((response) => response.json())
      .then((data) => setTodo(data));
  }, []);

  return (
    <div>
      <h1>Client-Side Rendering</h1>
      {todo ? (
        <div>
          <h2>{todo.title}</h2>
          <p>{todo.completed ? "Completed" : "Not completed"}</p>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}
