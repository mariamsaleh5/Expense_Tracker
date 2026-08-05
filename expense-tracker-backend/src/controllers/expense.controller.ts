import { Request, Response } from "express";
import expenseService from "../services/expense.service";

class ExpenseController {
  async createExpense(req: Request, res: Response) {
    const { title, amount, category, expense_date } = req.body;

    const result = await expenseService.createExpense(
      title,
      amount,
      category,
      expense_date,
      req.user
    );

    return res.status(201).json(result);
  }
 async getExpenses(req: Request, res: Response) {
  const { category, startDate, endDate } = req.query;

  const result = await expenseService.getExpenses(
    req.user,
    category as string,
    startDate as string,
    endDate as string
  );

  return res.status(200).json(result);
}
  async updateExpense(req: Request, res: Response) {
  const { id } = req.params;
  const { title, amount, category, expense_date } = req.body;

  const result = await expenseService.updateExpense(
    Number(id),
    title,
    amount,
    category,
    expense_date,
    req.user
  );

  return res.status(200).json(result);
}
async deleteExpense(req: Request, res: Response) {
  const { id } = req.params;

  const result = await expenseService.deleteExpense(
    Number(id),
    req.user
  );

  return res.status(200).json(result);
}
async getSummary(req: Request, res: Response) {
  const result = await expenseService.getSummary(req.user);

  return res.status(200).json(result);
}
async getCategories(req: Request, res: Response) {
  const result = await expenseService.getCategories(req.user);

  return res.status(200).json(result);
}
async getMonthlySummary(req: Request, res: Response) {
  const result = await expenseService.getMonthlySummary(req.user);

  return res.status(200).json(result);
}
}

export default new ExpenseController();