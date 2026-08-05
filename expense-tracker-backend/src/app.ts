import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes";
import expenseRoutes from "./routes/expense.routes";

const app = express();

app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Expense Tracker API is running 🚀",
  });
});
app.use("/auth", authRoutes);
app.use("/expenses", expenseRoutes);

export default app;