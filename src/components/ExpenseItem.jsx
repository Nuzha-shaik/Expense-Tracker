import { useState } from 'react';

const ExpenseItem = ({ expense, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: expense.title,
    amount: expense.amount,
    category: expense.category,
    description: expense.description
  });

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

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const handleUpdate = () => {
    if (!editData.title || !editData.amount) {
      alert('Please fill in all required fields');
      return;
    }

    onUpdate(expense.id, {
      ...editData,
      amount: parseFloat(editData.amount)
    });
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      onDelete(expense.id);
    }
  };

  if (isEditing) {
    return (
      <div className="expense-item editing">
        <input
          type="text"
          value={editData.title}
          onChange={(e) => setEditData({ ...editData, title: e.target.value })}
          className="edit-input"
        />
        <select
          value={editData.category}
          onChange={(e) => setEditData({ ...editData, category: e.target.value })}
          className="edit-select"
        >
          <option value="Food">🍔 Food</option>
          <option value="Transportation">🚗 Transportation</option>
          <option value="Housing">🏠 Housing</option>
          <option value="Utilities">⚡ Utilities</option>
          <option value="Entertainment">🎬 Entertainment</option>
          <option value="Healthcare">🏥 Healthcare</option>
          <option value="Shopping">👔 Shopping</option>
          <option value="Education">📚 Education</option>
          <option value="Travel">✈️ Travel</option>
          <option value="Other">💼 Other</option>
        </select>
        <input
          type="number"
          value={editData.amount}
          onChange={(e) => setEditData({ ...editData, amount: e.target.value })}
          className="edit-input"
          step="0.01"
        />
        <span>{formatDate(expense.date)}</span>
        <div className="expense-actions">
          <button onClick={handleUpdate} className="btn-save">
            ✓
          </button>
          <button onClick={() => setIsEditing(false)} className="btn-cancel">
            ✕
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="expense-item">
      <div className="expense-title">
        <span className="expense-icon">{getCategoryIcon(expense.category)}</span>
        <div>
          <span className="expense-name">{expense.title}</span>
          {expense.description && (
            <span className="expense-description">{expense.description}</span>
          )}
        </div>
      </div>
      <span className="expense-category">{expense.category}</span>
      <span className="expense-amount">₹{expense.amount.toFixed(2)}</span>
      <span className="expense-date">{formatDate(expense.date)}</span>
      <div className="expense-actions">
        <button 
          onClick={() => setIsEditing(true)} 
          className="btn-edit"
          title="Edit"
        >
          ✏️
        </button>
        <button 
          onClick={handleDelete} 
          className="btn-delete"
          title="Delete"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default ExpenseItem;
