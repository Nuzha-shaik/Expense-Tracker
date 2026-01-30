import ExpenseItem from './ExpenseItem';

const ExpenseList = ({ expenses, onDeleteExpense, onUpdateExpense }) => {
  if (expenses.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📭</div>
        <h3>No expenses yet</h3>
        <p>Start tracking your expenses by adding your first one!</p>
      </div>
    );
  }

  // Sort expenses by date (newest first)
  const sortedExpenses = [...expenses].sort((a, b) => 
    new Date(b.date) - new Date(a.date)
  );

  return (
    <div className="expense-list">
      <div className="expense-list-header">
        <span>Title</span>
        <span>Category</span>
        <span>Amount</span>
        <span>Date</span>
        <span>Actions</span>
      </div>
      {sortedExpenses.map(expense => (
        <ExpenseItem
          key={expense.id}
          expense={expense}
          onDelete={onDeleteExpense}
          onUpdate={onUpdateExpense}
        />
      ))}
    </div>
  );
};

export default ExpenseList;
