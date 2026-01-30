import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import AddExpense from './pages/AddExpense';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [expenses, setExpenses] = useState([]);

  // Load user and expenses from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      setUser(userData);
      loadExpenses(userData.email);
    }
  }, []);

  const loadExpenses = (email) => {
    const userExpenses = localStorage.getItem(`expenses_${email}`);
    if (userExpenses) {
      setExpenses(JSON.parse(userExpenses));
    } else {
      setExpenses([]);
    }
  };

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const foundUser = users.find(u => u.email === email && u.password === password);
    
    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
      loadExpenses(email);
      return true;
    }
    return false;
  };

  const signup = (name, email, password) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    if (users.some(u => u.email === email)) {
      return false;
    }
    
    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    return login(email, password);
  };

  const logout = () => {
    setUser(null);
    setExpenses([]);
    localStorage.removeItem('currentUser');
  };

  const addExpense = (expense) => {
    const newExpense = {
      ...expense,
      id: Date.now(),
      date: new Date().toISOString()
    };
    
    const updatedExpenses = [...expenses, newExpense];
    setExpenses(updatedExpenses);
    localStorage.setItem(`expenses_${user.email}`, JSON.stringify(updatedExpenses));
  };

  const deleteExpense = (id) => {
    const updatedExpenses = expenses.filter(exp => exp.id !== id);
    setExpenses(updatedExpenses);
    localStorage.setItem(`expenses_${user.email}`, JSON.stringify(updatedExpenses));
  };

  const updateExpense = (id, updatedData) => {
    const updatedExpenses = expenses.map(exp => 
      exp.id === id ? { ...exp, ...updatedData } : exp
    );
    setExpenses(updatedExpenses);
    localStorage.setItem(`expenses_${user.email}`, JSON.stringify(updatedExpenses));
  };

  const ProtectedRoute = ({ children }) => {
    return user ? children : <Navigate to="/login" />;
  };

  const PublicRoute = ({ children }) => {
    return !user ? children : <Navigate to="/dashboard" />;
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        
        <Route 
          path="/login" 
          element={
            <PublicRoute>
              <Login onLogin={login} />
            </PublicRoute>
          } 
        />
        
        <Route 
          path="/signup" 
          element={
            <PublicRoute>
              <Signup onSignup={signup} />
            </PublicRoute>
          } 
        />
        
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard 
                user={user}
                expenses={expenses}
                onLogout={logout}
                onDeleteExpense={deleteExpense}
                onUpdateExpense={updateExpense}
              />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/add-expense" 
          element={
            <ProtectedRoute>
              <AddExpense 
                user={user}
                onAddExpense={addExpense}
                onLogout={logout}
              />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </Router>
  );
}

export default App;
