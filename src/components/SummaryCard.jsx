import React from 'react';
import styles from './SummaryCard.module.css';
import { formatCurrency } from '../utils/calculations';

const SummaryCard = ({ title, value, icon, change, changeType = 'neutral' }) => {
  return (
    <div className={styles.card}>
      <div className={styles['card-header']}>
        <h3 className={styles['card-title']}>{title}</h3>
        <span className={styles['card-icon']}>{icon}</span>
      </div>
      <p className={styles['card-value']}>{formatCurrency(value)}</p>
      {change !== undefined && (
        <p className={`${styles['card-change']} ${styles[changeType]}`}>
          {changeType === 'positive' ? '↑' : changeType === 'negative' ? '↓' : '→'} {change}%
        </p>
      )}
    </div>
  );
};

export default SummaryCard;
