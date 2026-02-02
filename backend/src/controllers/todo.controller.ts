// import { Request, Response } from "express";
// import { Todo } from "../models/todo.model";

// let todos: Todo[] = [];

// export const getTodos = (req: Request, res: Response) => {
//   res.json(todos);
// };

// export const addTodo = (req: Request, res: Response) => {
//   const newTodo: Todo = {
//     id: Date.now(),
//     title: req.body.title,
//     completed: false,
//   };
//   todos.push(newTodo);
//   res.status(201).json(newTodo);
// };

// export const toggleTodo = (req: Request, res: Response) => {
//   const id = Number(req.params.id);
//   todos = todos.map(todo =>
//     todo.id === id ? { ...todo, completed: !todo.completed } : todo
//   );
//   res.json({ message: "Updated" });
// };

// export const deleteTodo = (req: Request, res: Response) => {
//   const id = Number(req.params.id);
//   todos = todos.filter(todo => todo.id !== id);
//   res.json({ message: "Deleted" });
// };

import { Request, Response } from "express";
import { pool } from "../db";

// GET all todos
export const getTodos = async (req: Request, res: Response) => {
  const result = await pool.query(
    "SELECT * FROM todos ORDER BY id DESC"
  );
  res.json(result.rows);
};

// CREATE todo
export const addTodo = async (req: Request, res: Response) => {
  const { title } = req.body;

  const result = await pool.query(
    "INSERT INTO todos (title) VALUES ($1) RETURNING *",
    [title]
  );

  res.status(201).json(result.rows[0]);
};

// TOGGLE todo
export const toggleTodo = async (req: Request, res: Response) => {
  const { id } = req.params;

  await pool.query(
    "UPDATE todos SET completed = NOT completed WHERE id = $1",
    [id]
  );

  res.json({ message: "Updated" });
};

// DELETE todo
export const deleteTodo = async (req: Request, res: Response) => {
  const { id } = req.params;

  await pool.query(
    "DELETE FROM todos WHERE id = $1",
    [id]
  );

  res.json({ message: "Deleted" });
};
