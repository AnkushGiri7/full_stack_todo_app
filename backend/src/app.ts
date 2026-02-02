import express from "express";
import cors from "cors";
import todoRoutes from "./routes/todo.routes";
import "./db"; // 👈 IMPORTANT

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/todos", todoRoutes);

export default app;
