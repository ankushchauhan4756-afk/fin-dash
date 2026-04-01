import React, { useMemo } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import styles from './Dashboard.module.css';
import SummaryCard from './SummaryCard';
import {
  calculateTotalBalance,
  calculateTotalIncome,
  calculateTotalExpenses,
  getSpendingByCategory,
  getMonthlyComparison,
} from '../utils/calculations';
import { balanceTrendData } from '../data/mockData';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#ec4899', '#14b8a6'];

const Dashboard = ({ transactions }) => {
  const stats = useMemo(() => {
    const balance = calculateTotalBalance(transactions);
    const income = calculateTotalIncome(transactions);
    const expenses = calculateTotalExpenses(transactions);

    return { balance, income, expenses };
  }, [transactions]);

  const spendingData = useMemo(() => getSpendingByCategory(transactions), [transactions]);

  const monthlyData = useMemo(() => getMonthlyComparison(transactions), [transactions]);

  return (
    <div className={styles.dashboard}>
      {/* Summary Cards */}
      <div className={styles['summary-grid']}>
        <SummaryCard
          title="Total Balance"
          value={stats.balance}
          icon="💰"
          change={12}
          changeType="positive"
        />
        <SummaryCard
          title="Total Income"
          value={stats.income}
          icon="↑"
          change={8}
          changeType="positive"
        />
        <SummaryCard
          title="Total Expenses"
          value={stats.expenses}
          icon="↓"
          change={5}
          changeType="neutral"
        />
      </div>

      {/* Charts */}
      <div className={styles['charts-grid']}>
        {/* Balance Trend Chart */}
        <div className={styles['chart-container']}>
          <h3 className={styles['chart-title']}>📈 Balance Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={balanceTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" stroke="var(--text-secondary)" />
              <YAxis stroke="var(--text-secondary)" />
              <Tooltip
                contentStyle={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: '0.5rem',
                  color: 'var(--text-primary)',
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="balance"
                stroke="var(--primary)"
                strokeWidth={2}
                dot={{ fill: 'var(--primary)', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Spending Breakdown Chart */}
        <div className={styles['chart-container']}>
          <h3 className={styles['chart-title']}>🍰 Spending Breakdown</h3>
          {spendingData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={spendingData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {spendingData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    borderRadius: '0.5rem',
                    color: 'var(--text-primary)',
                  }}
                  formatter={(value) => `$${value.toFixed(2)}`}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
              No expense data available
            </div>
          )}
        </div>

        {/* Monthly Comparison Chart */}
        <div className={styles['chart-container']}>
          <h3 className={styles['chart-title']}>📊 Monthly Comparison</h3>
          {monthlyData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" stroke="var(--text-secondary)" />
                <YAxis stroke="var(--text-secondary)" />
                <Tooltip
                  contentStyle={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    borderRadius: '0.5rem',
                    color: 'var(--text-primary)',
                  }}
                  formatter={(value) => `$${value.toFixed(2)}`}
                />
                <Legend />
                <Bar dataKey="income" fill="var(--success)" radius={[8, 8, 0, 0]} />
                <Bar dataKey="expense" fill="var(--danger)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
              No transaction data available
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
