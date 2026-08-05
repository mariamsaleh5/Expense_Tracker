import { Router } from "express";
import expenseController from "../controllers/expense.controller";
import authMiddleware from "../middleware/auth.middleware";
import validate from "../middleware/validate.middleware";
import { expenseSchema } from "../validations/expense.validation";

const router = Router();
router.get("/summary", authMiddleware, expenseController.getSummary);
router.get("/categories", authMiddleware, expenseController.getCategories);
router.post(
  "/",
  authMiddleware,
  validate(expenseSchema),
  expenseController.createExpense
);
router.get("/", authMiddleware, expenseController.getExpenses);

router.put(
  "/:id",
  authMiddleware,
  validate(expenseSchema),
  expenseController.updateExpense
);
router.delete("/:id", authMiddleware, expenseController.deleteExpense);
router.get("/monthly", authMiddleware, expenseController.getMonthlySummary);

export default router;