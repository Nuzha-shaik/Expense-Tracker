import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Summary from '../components/Summary';
import ExpenseList from '../components/ExpenseList';
import Charts from '../components/Charts';

const Dashboard = ({ user, expenses, onLogout, onDeleteExpense, onUpdateExpense }) => {
  const [showCharts, setShowCharts] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="dashboard">
      <Navbar user={user} onLogout={onLogout} />
      
      <div className="dashboard-container">
        <div className="dashboard-header">
          <div>
            <h1>Welcome back, {user.name}! 👋</h1>
            <p>Track and manage your expenses</p>
          </div>
          <button 
            className="btn-primary"
            onClick={() => navigate('/add-expense')}
          >
            + Add Expense
          </button>
        </div>

        <Summary expenses={expenses} />

        <div className="section-header">
          <h2>Expense Overview</h2>
          <button 
            className="btn-secondary"
            onClick={() => setShowCharts(!showCharts)}
          >
            {showCharts ? '📋 Show List' : '📊 Show Charts'}
          </button>
        </div>

        {showCharts ? (
          <Charts expenses={expenses} />
        ) : (
          <ExpenseList 
            expenses={expenses}
            onDeleteExpense={onDeleteExpense}
            onUpdateExpense={onUpdateExpense}
          />
        )}
      </div>
    </div>
  );
};

export default Dashboard;
