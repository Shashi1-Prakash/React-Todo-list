 import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import "./App.css";

export default function TodoList() {
  const [todos, setTodos] = useState([{ task: "sample-task", id: uuidv4(), isDone: false }]);
  const [newTodo, setNewTodo] = useState("");

  const addNewTask = () => {
    if (newTodo.trim() === "") return;
    setTodos([...todos, { task: newTodo, id: uuidv4(), isDone: false }]);
    setNewTodo("");
  };

  const deleteTodo = (id) => setTodos(todos.filter((todo) => todo.id !== id));

  const updateTodoValue = (event) => setNewTodo(event.target.value);

  const markCaseDone = () =>
    setTodos((prevTodos) => prevTodos.map((todo) => ({ ...todo, isDone: true })));

  const markIsDone = (id) =>
    setTodos((prevTodos) =>
      prevTodos.map((todo) => (todo.id === id ? { ...todo, isDone: true } : todo))
    );

  return (
    <div className="todo-container">
      <input
        placeholder="Enter a new task..."
        value={newTodo}
        onChange={updateTodoValue}
      />
      <button className="add-btn" onClick={addNewTask}>
        Add Task
      </button>

      <h2>Todo List</h2>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span className={todo.isDone ? "done" : ""}>{todo.task}</span>
            <div>
              <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>
                Delete
              </button>
              &nbsp;
              <button className="done-btn" onClick={() => markIsDone(todo.id)}>
                Done
              </button>
            </div>
          </li>
        ))}
      </ul>

      <button className="markall-btn" onClick={markCaseDone}>
        Mark All Done
      </button>
    </div>
  );
}
