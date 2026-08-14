import express from "express";
import studentRoutes from "./routes/student.routes";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("API is working");
});

app.use(studentRoutes);

export default app;