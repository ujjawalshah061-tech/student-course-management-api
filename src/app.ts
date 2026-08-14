import express from "express";
import studentRoutes from "./routes/student.routes";
import courseRoutes from "./routes/course.routes";
import enrollmentRoutes from "./routes/enrollment.route";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("API is working");
});

app.use(studentRoutes);
app.use(courseRoutes);
app.use(enrollmentRoutes);

export default app;