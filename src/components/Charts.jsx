const Charts = ({ expenses }) => {
  const getCategoryData = () => {
    const categories = {};
    expenses.forEach(expense => {
      categories[expense.category] = (categories[expense.category] || 0) + expense.amount;
    });
    
    return Object.entries(categories)
      .map(([category, amount]) => ({ category, amount }))
      .sort((a, b) => b.amount - a.amount);
  };

  const getMonthlyData = () => {
    const months = {};
    expenses.forEach(expense => {
      const date = new Date(expense.date);
      const monthKey = `${date.getFullYear()}-${date.getMonth() + 1}`;
      months[monthKey] = (months[monthKey] || 0) + expense.amount;
    });
    
    return Object.entries(months)
      .map(([month, amount]) => ({ month, amount }))
      .sort((a, b) => a.month.localeCompare(b.month));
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

  const formatMonth = (monthKey) => {
    const [year, month] = monthKey.split('-');
    const date = new Date(year, month - 1);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const categoryData = getCategoryData();
  const monthlyData = getMonthlyData();
  const maxCategoryAmount = Math.max(...categoryData.map(d => d.amount), 1);
  const maxMonthlyAmount = Math.max(...monthlyData.map(d => d.amount), 1);

  if (expenses.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📊</div>
        <h3>No data to display</h3>
        <p>Add some expenses to see charts and statistics</p>
      </div>
    );
  }

  return (
    <div className="charts-container">
      {/* Category Chart */}
      <div className="chart-card">
        <h3>Expenses by Category</h3>
        <div className="bar-chart">
          {categoryData.map(({ category, amount }) => (
            <div key={category} className="bar-item">
              <div className="bar-label">
                <span className="bar-icon">{getCategoryIcon(category)}</span>
                <span className="bar-name">{category}</span>
              </div>
              <div className="bar-container">
                <div 
                  className="bar-fill"
                  style={{ width: `${(amount / maxCategoryAmount) * 100}%` }}
                >
                  <span className="bar-value">₹{amount.toFixed(2)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Monthly Trend Chart */}
      <div className="chart-card">
        <h3>Monthly Trend</h3>
        <div className="line-chart">
          {monthlyData.map(({ month, amount }) => (
            <div key={month} className="line-item">
              <div className="line-label">{formatMonth(month)}</div>
              <div className="line-container">
                <div 
                  className="line-fill"
                  style={{ height: `${(amount / maxMonthlyAmount) * 100}%` }}
                >
                  <span className="line-value">₹{amount.toFixed(2)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Category Pie Chart */}
      <div className="chart-card">
        <h3>Category Distribution</h3>
        <div className="pie-chart-legend">
          {categoryData.map(({ category, amount }) => {
            const total = categoryData.reduce((sum, item) => sum + item.amount, 0);
            const percentage = ((amount / total) * 100).toFixed(1);
            
            return (
              <div key={category} className="legend-item">
                <div className="legend-color" style={{ 
                  backgroundColor: `hsl(${categoryData.indexOf({ category, amount }) * 40}, 70%, 60%)` 
                }}></div>
                <div className="legend-info">
                  <span className="legend-name">
                    {getCategoryIcon(category)} {category}
                  </span>
                  <span className="legend-value">
                    ₹{amount.toFixed(2)} ({percentage}%)
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Statistics */}
      <div className="chart-card stats-card">
        <h3>Statistics</h3>
        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-label">Total Expenses</span>
            <span className="stat-value">
              {expenses.length}
            </span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Average Expense</span>
            <span className="stat-value">
              ₹{(expenses.reduce((sum, e) => sum + e.amount, 0) / expenses.length).toFixed(2)}
            </span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Highest Expense</span>
            <span className="stat-value">
              ₹{Math.max(...expenses.map(e => e.amount)).toFixed(2)}
            </span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Lowest Expense</span>
            <span className="stat-value">
              ₹{Math.min(...expenses.map(e => e.amount)).toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Charts;
