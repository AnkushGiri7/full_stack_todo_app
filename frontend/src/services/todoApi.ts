import axios from "axios";
import type  { Todo } from "../types/Todo";

const API_URL = "http://localhost:5000/api/todos";

export const getTodos = () =>
  axios.get<Todo[]>(API_URL);

export const createTodo = (title: string) =>
  axios.post<Todo>(API_URL, { title });

export const toggleTodo = (id: number) =>
  axios.patch(`${API_URL}/${id}`);

export const deleteTodo = (id: number) =>
  axios.delete(`${API_URL}/${id}`);
