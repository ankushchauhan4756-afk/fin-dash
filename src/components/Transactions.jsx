import React, { useState, useMemo } from 'react';
import styles from './Transactions.module.css';
import { formatCurrency, formatDate, filterTransactions } from '../utils/calculations';
import { categories } from '../data/mockData';

const Transactions = ({ transactions, role, onAdd, onEdit, onDelete }) => {
  const [filters, setFilters] = useState({
    search: '',
    category: 'All',
    type: 'All',
    sortBy: 'date-desc',
  });

  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTransaction, setNewTransaction] = useState({
    description: '',
    category: 'Food',
    amount: '',
    type: 'expense',
    date: new Date().toISOString().split('T')[0],
  });

  const filteredTransactions = useMemo(() => {
    return filterTransactions(transactions, filters);
  }, [transactions, filters]);

  const handleEdit = (transaction) => {
    if (role !== 'admin') return;
    setEditingId(transaction.id);
    setEditForm({ ...transaction });
  };

  const handleSaveEdit = (id) => {
    onEdit(id, editForm);
    setEditingId(null);
  };

  const handleDelete = (id) => {
    if (role !== 'admin') return;
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      onDelete(id);
    }
  };

  const handleReset = () => {
    setFilters({
      search: '',
      category: 'All',
      type: 'All',
      sortBy: 'date-desc',
    });
  };

  const handleAddTransaction = (e) => {
    e.preventDefault();
    if (!newTransaction.description || !newTransaction.amount) {
      alert('Please fill in all fields');
      return;
    }
    onAdd({
      ...newTransaction,
      amount: parseFloat(newTransaction.amount),
    });
    setShowAddForm(false);
    setNewTransaction({
      description: '',
      category: 'Food',
      amount: '',
      type: 'expense',
      date: new Date().toISOString().split('T')[0],
    });
  };

  return (
    <div className={styles['transactions-container']}>
      <h2 className={styles['section-title']}>📋 Transactions</h2>

      {/* Filters */}
      <div className={styles['filters-section']}>
        <div className={styles['filters-grid']}>
          <div className={styles['filter-group']}>
            <label className={styles['filter-label']}>Search</label>
            <input
              type="text"
              className={styles['filter-input']}
              placeholder="Search by description or category..."
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            />
          </div>

          <div className={styles['filter-group']}>
            <label className={styles['filter-label']}>Category</label>
            <select
              className={styles['filter-select']}
              value={filters.category}
              onChange={(e) => setFilters({ ...filters, category: e.target.value })}
            >
              <option>All</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className={styles['filter-group']}>
            <label className={styles['filter-label']}>Type</label>
            <select
              className={styles['filter-select']}
              value={filters.type}
              onChange={(e) => setFilters({ ...filters, type: e.target.value })}
            >
              <option>All</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>

          <div className={styles['filter-group']}>
            <label className={styles['filter-label']}>Sort By</label>
            <select
              className={styles['filter-select']}
              value={filters.sortBy}
              onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
            >
              <option value="date-desc">Date (Newest)</option>
              <option value="date-asc">Date (Oldest)</option>
              <option value="amount-desc">Amount (High to Low)</option>
              <option value="amount-asc">Amount (Low to High)</option>
            </select>
          </div>
        </div>

        <div className={styles['filter-buttons']}>
          {role === 'admin' && (
            <button
              className={styles['btn-add']}
              onClick={() => setShowAddForm(!showAddForm)}
            >
              ➕ {showAddForm ? 'Close' : 'Add Transaction'}
            </button>
          )}
          <button className={styles['btn-reset']} onClick={handleReset}>
            🔄 Reset Filters
          </button>
          <span style={{ color: 'var(--text-secondary)', alignSelf: 'center' }}>
            Showing {filteredTransactions.length} of {transactions.length} transactions
          </span>
        </div>
      </div>

      {/* Add Transaction Form */}
      {showAddForm && role === 'admin' && (
        <div className={styles['add-form-container']}>
          <form onSubmit={handleAddTransaction} className={styles['add-form']}>
            <h3 className={styles['form-title']}>➕ Add New Transaction</h3>
            <div className={styles['form-grid']}>
              <div className={styles['form-group']}>
                <label className={styles['form-label']}>Description</label>
                <input
                  type="text"
                  className={styles['form-input']}
                  placeholder="e.g., Grocery shopping"
                  value={newTransaction.description}
                  onChange={(e) =>
                    setNewTransaction({ ...newTransaction, description: e.target.value })
                  }
                />
              </div>
              <div className={styles['form-group']}>
                <label className={styles['form-label']}>Category</label>
                <select
                  className={styles['form-input']}
                  value={newTransaction.category}
                  onChange={(e) =>
                    setNewTransaction({ ...newTransaction, category: e.target.value })
                  }
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div className={styles['form-group']}>
                <label className={styles['form-label']}>Amount</label>
                <input
                  type="number"
                  className={styles['form-input']}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  value={newTransaction.amount}
                  onChange={(e) =>
                    setNewTransaction({ ...newTransaction, amount: e.target.value })
                  }
                />
              </div>
              <div className={styles['form-group']}>
                <label className={styles['form-label']}>Type</label>
                <select
                  className={styles['form-input']}
                  value={newTransaction.type}
                  onChange={(e) =>
                    setNewTransaction({ ...newTransaction, type: e.target.value })
                  }
                >
                  <option value="income">Income</option>
                  <option value="expense">Expense</option>
                </select>
              </div>
              <div className={styles['form-group']}>
                <label className={styles['form-label']}>Date</label>
                <input
                  type="date"
                  className={styles['form-input']}
                  value={newTransaction.date}
                  onChange={(e) =>
                    setNewTransaction({ ...newTransaction, date: e.target.value })
                  }
                />
              </div>
            </div>
            <div className={styles['form-actions']}>
              <button type="submit" className={styles['btn-submit']}>
                ✓ Add Transaction
              </button>
              <button
                type="button"
                className={styles['btn-cancel']}
                onClick={() => setShowAddForm(false)}
              >
                ✕ Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Transactions List */}
      {filteredTransactions.length > 0 ? (
        <div className={styles['transactions-list']}>
          {filteredTransactions.map((transaction) => (
            <div key={transaction.id} className={styles['transaction-item']}>
              <div className={styles['transaction-info']}>
                <div className={styles['transaction-field']}>
                  <span className={styles['transaction-label']}>Date</span>
                  <span className={styles['transaction-date']}>{formatDate(transaction.date)}</span>
                </div>

                <div className={styles['transaction-field']}>
                  <span className={styles['transaction-label']}>Description</span>
                  {editingId === transaction.id ? (
                    <input
                      type="text"
                      value={editForm.description}
                      onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                      style={{
                        padding: '0.5rem',
                        borderRadius: '0.375rem',
                        border: `1px solid var(--primary)`,
                        backgroundColor: 'var(--bg-light)',
                        color: 'var(--text-primary)',
                      }}
                    />
                  ) : (
                    <span>{transaction.description}</span>
                  )}
                </div>

                <div className={styles['transaction-field']}>
                  <span className={styles['transaction-label']}>Category</span>
                  {editingId === transaction.id ? (
                    <select
                      value={editForm.category}
                      onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                      style={{
                        padding: '0.5rem',
                        borderRadius: '0.375rem',
                        border: `1px solid var(--primary)`,
                        backgroundColor: 'var(--bg-light)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <span className={styles['transaction-category']}>{transaction.category}</span>
                  )}
                </div>

                <div className={styles['transaction-field']}>
                  <span className={styles['transaction-label']}>Amount</span>
                  {editingId === transaction.id ? (
                    <input
                      type="number"
                      value={editForm.amount}
                      onChange={(e) => setEditForm({ ...editForm, amount: parseFloat(e.target.value) })}
                      style={{
                        padding: '0.5rem',
                        borderRadius: '0.375rem',
                        border: `1px solid var(--primary)`,
                        backgroundColor: 'var(--bg-light)',
                        color: 'var(--text-primary)',
                      }}
                    />
                  ) : (
                    <span
                      className={`${styles['transaction-amount']} ${
                        transaction.type === 'income'
                          ? styles['amount-positive']
                          : styles['amount-negative']
                      }`}
                    >
                      <span>{transaction.type === 'income' ? '+' : '-'}</span>
                      <span>{formatCurrency(transaction.amount)}</span>
                    </span>
                  )}
                </div>
              </div>

              {role === 'admin' && (
                <div className={styles['transaction-actions']}>
                  {editingId === transaction.id ? (
                    <>
                      <button
                        className={styles['btn-action']}
                        onClick={() => handleSaveEdit(transaction.id)}
                      >
                        ✓ Save
                      </button>
                      <button
                        className={styles['btn-action']}
                        onClick={() => setEditingId(null)}
                      >
                        ✕ Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        className={styles['btn-action']}
                        onClick={() => handleEdit(transaction)}
                      >
                        ✎ Edit
                      </button>
                      <button
                        className={`${styles['btn-action']} ${styles['btn-danger']}`}
                        onClick={() => handleDelete(transaction.id)}
                      >
                        🗑 Delete
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className={styles['empty-state']}>
          <div className={styles['empty-state-icon']}>📭</div>
          <h3 className={styles['empty-state-title']}>No Transactions Found</h3>
          <p>Try adjusting your filters or add a new transaction.</p>
        </div>
      )}
    </div>
  );
};

export default Transactions;
