import pool from "../config/database";

class ExpenseService {
  async createExpense(
    title: string,
    amount: number,
    category: string,
    expense_date: string,
    user: any
  ) {
    const result = await pool.query(
      `INSERT INTO expenses
      (title, amount, category, expense_date, user_id)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *`,
      [
        title,
        amount,
        category,
        expense_date,
        user.id,
      ]
    );

    return {
      success: true,
      message: "Expense added successfully",
      expense: result.rows[0],
    };
  }
async getExpenses(
  user: any,
  category?: string,
  startDate?: string,
  endDate?: string
) {
  let query = `
    SELECT *
    FROM expenses
    WHERE user_id = $1
  `;

  const values: any[] = [user.id];
  let index = 2;

  if (category) {
    query += ` AND category = $${index}`;
    values.push(category);
    index++;
  }

  if (startDate) {
    query += ` AND expense_date >= $${index}`;
    values.push(startDate);
    index++;
  }

  if (endDate) {
    query += ` AND expense_date <= $${index}`;
    values.push(endDate);
    index++;
  }

  query += ` ORDER BY expense_date DESC`;

  const result = await pool.query(query, values);

  return {
    success: true,
    expenses: result.rows,
  };
}
async updateExpense(
  id: number,
  title: string,
  amount: number,
  category: string,
  expense_date: string,
  user: any
) {
  const result = await pool.query(
    `
    UPDATE expenses
    SET
      title = $1,
      amount = $2,
      category = $3,
      expense_date = $4
    WHERE id = $5
      AND user_id = $6
    RETURNING *;
    `,
    [
      title,
      amount,
      category,
      expense_date,
      id,
      user.id,
    ]
  );

  if (result.rows.length === 0) {
    return {
      success: false,
      message: "Expense not found",
    };
  }

  return {
    success: true,
    message: "Expense updated successfully",
    expense: result.rows[0],
  };
}
async deleteExpense(id: number, user: any) {
  const result = await pool.query(
    `
    DELETE FROM expenses
    WHERE id = $1
      AND user_id = $2
    RETURNING *;
    `,
    [id, user.id]
  );

  if (result.rows.length === 0) {
    return {
      success: false,
      message: "Expense not found",
    };
  }

  return {
    success: true,
    message: "Expense deleted successfully",
    expense: result.rows[0],
  };
}
async getSummary(user: any) {
  const result = await pool.query(
    `
    SELECT
      COUNT(*) AS total_transactions,
      COALESCE(SUM(amount), 0) AS total_expenses
    FROM expenses
    WHERE user_id = $1;
    `,
    [user.id]
  );

  return {
    success: true,
    summary: result.rows[0],
  };
}
async getCategories(user: any) {
  const result = await pool.query(
    `
    SELECT
      category,
      COUNT(*) AS total_transactions,
      SUM(amount) AS total_amount
    FROM expenses
    WHERE user_id = $1
    GROUP BY category
    ORDER BY total_amount DESC;
    `,
    [user.id]
  );

  return {
    success: true,
    categories: result.rows,
  };
}async getMonthlySummary(user: any) {
  const result = await pool.query(
    `
    SELECT
      TO_CHAR(expense_date, 'Month') AS month,
      SUM(amount) AS total
    FROM expenses
    WHERE user_id = $1
    GROUP BY TO_CHAR(expense_date, 'Month'),
             EXTRACT(MONTH FROM expense_date)
    ORDER BY EXTRACT(MONTH FROM expense_date);
    `,
    [user.id]
  );

  return {
    success: true,
    monthlySummary: result.rows,
  };
}
}

export default new ExpenseService();