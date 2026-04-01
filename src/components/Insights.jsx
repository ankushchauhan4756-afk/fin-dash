import React, { useMemo } from 'react';
import styles from './Insights.module.css';
import { getHighestSpendingCategory, getMonthlyComparison, formatCurrency } from '../utils/calculations';

const Insights = ({ transactions }) => {
  const highestCategory = useMemo(() => getHighestSpendingCategory(transactions), [transactions]);
  
  const monthlyData = useMemo(() => getMonthlyComparison(transactions), [transactions]);

  const getMonthlyChange = () => {
    if (monthlyData.length < 2) return { income: 0, expense: 0 };
    
    const current = monthlyData[monthlyData.length - 1];
    const previous = monthlyData[monthlyData.length - 2];
    
    return {
      income: ((current.income - previous.income) / (previous.income || 1)) * 100,
      expense: ((current.expense - previous.expense) / (previous.expense || 1)) * 100,
    };
  };

  const monthlyChange = getMonthlyChange();

  const totalByCategory = useMemo(() => {
    const categories = {};
    transactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        categories[t.category] = (categories[t.category] || 0) + t.amount;
      });
    return Object.entries(categories)
      .map(([category, amount]) => ({ category, amount }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5);
  }, [transactions]);

  const maxAmount = Math.max(...totalByCategory.map((c) => c.amount), 1);

  return (
    <div className={styles['insights-container']}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '1.5rem' }}>
        💡 Financial Insights
      </h2>

      <div className={styles['insights-grid']}>
        {/* Highest Spending Category */}
        <div className={styles['insight-card']}>
          <div className={styles['insight-header']}>
            <span className={styles['insight-icon']}>🏆</span>
            <h3 className={styles['insight-title']}>Highest Spending</h3>
          </div>
          {highestCategory ? (
            <div className={styles['insight-content']}>
              <div className={styles['insight-stat']}>
                <span className={styles['insight-stat-label']}>{highestCategory.name}</span>
                <span className={styles['insight-stat-value']}>
                  {formatCurrency(highestCategory.value)}
                </span>
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: 0 }}>
                Your highest spending category. Consider budgeting or reducing expenses in this area.
              </p>
            </div>
          ) : (
            <div className={styles['empty-insight']}>No expense data available</div>
          )}
        </div>

        {/* Monthly Comparison */}
        <div className={styles['insight-card']}>
          <div className={styles['insight-header']}>
            <span className={styles['insight-icon']}>📊</span>
            <h3 className={styles['insight-title']}>Monthly Comparison</h3>
          </div>
          {monthlyData.length >= 2 ? (
            <div className={styles['insight-content']}>
              <div className={styles['comparison-item']}>
                <div className={styles['comparison-label']}>Current Income</div>
                <div className={styles['comparison-value']}>
                  {formatCurrency(monthlyData[monthlyData.length - 1].income)}
                </div>
                <div className={`${styles['comparison-change']} ${monthlyChange.income >= 0 ? styles.positive : styles.negative}`}>
                  {monthlyChange.income >= 0 ? '↑' : '↓'} {Math.abs(monthlyChange.income).toFixed(1)}%
                </div>
              </div>
              <div className={styles['comparison-item']}>
                <div className={styles['comparison-label']}>Current Expenses</div>
                <div className={styles['comparison-value']}>
                  {formatCurrency(monthlyData[monthlyData.length - 1].expense)}
                </div>
                <div className={`${styles['comparison-change']} ${monthlyChange.expense >= 0 ? styles.negative : styles.positive}`}>
                  {monthlyChange.expense >= 0 ? '↑' : '↓'} {Math.abs(monthlyChange.expense).toFixed(1)}%
                </div>
              </div>
            </div>
          ) : (
            <div className={styles['empty-insight']}>Not enough data for comparison</div>
          )}
        </div>

        {/* Top Categories */}
        <div className={styles['insight-card']}>
          <div className={styles['insight-header']}>
            <span className={styles['insight-icon']}>📈</span>
            <h3 className={styles['insight-title']}>Top 5 Categories</h3>
          </div>
          {totalByCategory.length > 0 ? (
            <div className={styles['insight-content']}>
              {totalByCategory.map((category, index) => (
                <div key={index} className={styles['insight-bar']}>
                  <span className={styles['insight-bar-label']}>{category.category}</span>
                  <div className={styles['insight-bar-container']}>
                    <div
                      className={styles['insight-bar-fill']}
                      style={{ width: `${(category.amount / maxAmount) * 100}%` }}
                    >
                      {((category.amount / maxAmount) * 100).toFixed(0)}%
                    </div>
                  </div>
                  <span style={{ fontWeight: 600, fontSize: '0.875rem', minWidth: '70px' }}>
                    {formatCurrency(category.amount)}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className={styles['empty-insight']}>No category data available</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Insights;
