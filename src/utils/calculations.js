export const calculateTotalBalance = (transactions) => {
  return transactions.reduce((total, transaction) => {
    if (transaction.type === 'income') {
      return total + transaction.amount;
    } else {
      return total - transaction.amount;
    }
  }, 0);
};

export const calculateTotalIncome = (transactions) => {
  return transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
};

export const calculateTotalExpenses = (transactions) => {
  return transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
};

export const getSpendingByCategory = (transactions) => {
  const spending = {};
  transactions
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      spending[t.category] = (spending[t.category] || 0) + t.amount;
    });
  return Object.entries(spending)
    .map(([category, amount]) => ({ name: category, value: amount }))
    .sort((a, b) => b.value - a.value);
};

export const getHighestSpendingCategory = (transactions) => {
  const spending = getSpendingByCategory(transactions);
  return spending.length > 0 ? spending[0] : null;
};

export const getMonthlyComparison = (transactions) => {
  const months = {};
  transactions.forEach((t) => {
    const date = new Date(t.date);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    if (!months[monthKey]) {
      months[monthKey] = { income: 0, expense: 0 };
    }
    if (t.type === 'income') {
      months[monthKey].income += t.amount;
    } else {
      months[monthKey].expense += t.amount;
    }
  });

  return Object.entries(months)
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-6)
    .map(([month, data]) => ({
      month: new Date(month + '-01').toLocaleString('default', { month: 'short', year: '2-digit' }),
      income: data.income,
      expense: data.expense,
    }));
};

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const filterTransactions = (transactions, filters) => {
  let filtered = [...transactions];

  if (filters.search) {
    const searchLower = filters.search.toLowerCase();
    filtered = filtered.filter(
      (t) =>
        t.description.toLowerCase().includes(searchLower) ||
        t.category.toLowerCase().includes(searchLower)
    );
  }

  if (filters.category && filters.category !== 'All') {
    filtered = filtered.filter((t) => t.category === filters.category);
  }

  if (filters.type && filters.type !== 'All') {
    filtered = filtered.filter((t) => t.type === filters.type);
  }

  if (filters.sortBy === 'date-desc') {
    filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
  } else if (filters.sortBy === 'date-asc') {
    filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
  } else if (filters.sortBy === 'amount-desc') {
    filtered.sort((a, b) => b.amount - a.amount);
  } else if (filters.sortBy === 'amount-asc') {
    filtered.sort((a, b) => a.amount - b.amount);
  }

  return filtered;
};
