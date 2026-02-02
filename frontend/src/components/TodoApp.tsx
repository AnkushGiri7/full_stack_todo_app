import { useEffect, useState } from "react";
import type  { Todo } from "../types/Todo";
import * as api from "../services/todoApi";

const TodoApp = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  const loadTodos = async () => {
    setLoading(true);
    const res = await api.getTodos();
    setTodos(res.data);
    setLoading(false);
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const addTodo = async () => {
    if (!title.trim()) return;
    await api.createTodo(title);
    setTitle("");
    loadTodos();
  };

  const toggle = async (id: number) => {
    await api.toggleTodo(id);
    loadTodos();
  };

  const remove = async (id: number) => {
    await api.deleteTodo(id);
    loadTodos();
  };

  return (
    <div style={styles.container}>
      <h2>📝 Todo App</h2>

      <div style={styles.inputBox}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter a todo..."
          style={styles.input}
        />
        <button onClick={addTodo}>Add</button>
      </div>

      {loading && <p>Loading...</p>}

      <ul>
        {todos.map((todo) => (
          <li key={todo.id} style={styles.item}>
            <span
              onClick={() => toggle(todo.id)}
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
                cursor: "pointer",
              }}
            >
              {todo.title}
            </span>

            <button onClick={() => remove(todo.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

const styles: any = {
  container: {
    maxWidth: 400,
    margin: "auto",
    padding: 20,
    border: "1px solid #ddd",
    borderRadius: 8,
  },
  inputBox: {
    display: "flex",
    gap: 8,
  },
  input: {
    flex: 1,
    padding: 8,
  },
  item: {
    display: "flex",
    justifyContent: "space-between",
    padding: 8,
  },
};

export default TodoApp;
