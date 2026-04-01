import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Transactions from './components/Transactions';
import Insights from './components/Insights';
import { initialTransactions } from './data/mockData';
import './App.css';

const App = () => {
  const [transactions, setTransactions] = useState([]);
  const [role, setRole] = useState('viewer');
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Load transactions from localStorage on mount
  useEffect(() => {
    const savedTransactions = localStorage.getItem('transactions');
    const savedRole = localStorage.getItem('role');
    const savedDarkMode = localStorage.getItem('darkMode');

    if (savedTransactions) {
      const parsed = JSON.parse(savedTransactions);
      setTransactions(parsed.length > 0 ? parsed : initialTransactions);
    } else {
      setTransactions(initialTransactions);
    }

    if (savedRole) {
      setRole(savedRole);
    }

    if (savedDarkMode) {
      setIsDarkMode(JSON.parse(savedDarkMode));
    }
  }, []);

  // Save transactions to localStorage
  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  // Save role to localStorage
  useEffect(() => {
    localStorage.setItem('role', role);
  }, [role]);

  // Save dark mode to localStorage and apply to body
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [isDarkMode]);

  const handleAddTransaction = (transaction) => {
    if (role !== 'admin') return;
    const newTransaction = {
      ...transaction,
      id: Math.max(...transactions.map((t) => t.id), 0) + 1,
    };
    setTransactions([newTransaction, ...transactions]);
  };

  const handleEditTransaction = (id, updatedTransaction) => {
    if (role !== 'admin') return;
    setTransactions(
      transactions.map((t) => (t.id === id ? { ...updatedTransaction, id } : t))
    );
  };

  const handleDeleteTransaction = (id) => {
    if (role !== 'admin') return;
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const handleRoleChange = (newRole) => {
    setRole(newRole);
  };

  const handleToggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className="app">
      <Header
        role={role}
        onRoleChange={handleRoleChange}
        isDarkMode={isDarkMode}
        onToggleDarkMode={handleToggleDarkMode}
      />
      <main className="app-main">
        <Dashboard transactions={transactions} />
        <Transactions
          transactions={transactions}
          role={role}
          onAdd={handleAddTransaction}
          onEdit={handleEditTransaction}
          onDelete={handleDeleteTransaction}
        />
        <Insights transactions={transactions} />
      </main>
      <footer className="app-footer">
        <p>&copy; 2024 FinDash. A simple personal finance dashboard.</p>
      </footer>
    </div>
  );
};

export default App;
