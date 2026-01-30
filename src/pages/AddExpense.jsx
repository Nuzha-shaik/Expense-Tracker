import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ExpenseForm from '../components/ExpenseForm';

const AddExpense = ({ user, onAddExpense, onLogout }) => {
  const navigate = useNavigate();

  const handleAddExpense = (expense) => {
    onAddExpense(expense);
    navigate('/dashboard');
  };

  return (
    <div className="dashboard">
      <Navbar user={user} onLogout={onLogout} />
      
      <div className="dashboard-container">
        <div className="page-header">
          <button 
            className="btn-back"
            onClick={() => navigate('/dashboard')}
          >
            ← Back
          </button>
          <h1>Add New Expense</h1>
        </div>

        <ExpenseForm onSubmit={handleAddExpense} />
      </div>
    </div>
  );
};

export default AddExpense;
