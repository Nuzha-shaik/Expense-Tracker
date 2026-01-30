const Summary = ({ expenses }) => {
  const calculateTotal = () => {
    return expenses.reduce((sum, expense) => sum + expense.amount, 0);
  };

  const calculateMonthlyTotal = () => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    
    return expenses
      .filter(expense => {
        const expenseDate = new Date(expense.date);
        return expenseDate.getMonth() === currentMonth && 
               expenseDate.getFullYear() === currentYear;
      })
      .reduce((sum, expense) => sum + expense.amount, 0);
  };

  const calculateWeeklyTotal = () => {
    const now = new Date();
    const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    return expenses
      .filter(expense => new Date(expense.date) >= oneWeekAgo)
      .reduce((sum, expense) => sum + expense.amount, 0);
  };

  const getCategoryTotal = (category) => {
    return expenses
      .filter(expense => expense.category === category)
      .reduce((sum, expense) => sum + expense.amount, 0);
  };

  const getTopCategory = () => {
    const categories = {};
    expenses.forEach(expense => {
      categories[expense.category] = (categories[expense.category] || 0) + expense.amount;
    });
    
    const topCategory = Object.entries(categories).sort((a, b) => b[1] - a[1])[0];
    return topCategory ? topCategory[0] : 'N/A';
  };

  const getCategoryIcon = (category) => {
    const icons = {
      'Food': '🍔',
      'Transportation': '🚗',
      'Housing': '🏠',
      'Utilities': '⚡',
      'Entertainment': '🎬',
      'Healthcare': '🏥',
      'Shopping': '👔',
      'Education': '📚',
      'Travel': '✈️',
      'Other': '💼'
    };
    return icons[category] || '💰';
  };

  return (
    <div className="summary">
      <div className="summary-card primary">
        <div className="summary-icon">💵</div>
        <div className="summary-content">
          <span className="summary-label">Total Expenses</span>
          <span className="summary-value">₹{calculateTotal().toFixed(2)}</span>
        </div>
      </div>

      <div className="summary-card">
        <div className="summary-icon">📅</div>
        <div className="summary-content">
          <span className="summary-label">This Month</span>
          <span className="summary-value">₹{calculateMonthlyTotal().toFixed(2)}</span>
        </div>
      </div>

      <div className="summary-card">
        <div className="summary-icon">📊</div>
        <div className="summary-content">
          <span className="summary-label">This Week</span>
          <span className="summary-value">₹{calculateWeeklyTotal().toFixed(2)}</span>
        </div>
      </div>

      <div className="summary-card">
        <div className="summary-icon">{getCategoryIcon(getTopCategory())}</div>
        <div className="summary-content">
          <span className="summary-label">Top Category</span>
          <span className="summary-value">{getTopCategory()}</span>
        </div>
      </div>
    </div>
  );
};

export default Summary;
