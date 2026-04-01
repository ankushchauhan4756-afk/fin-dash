import React from 'react';
import styles from './Header.module.css';

const Header = ({ role, onRoleChange, isDarkMode, onToggleDarkMode }) => {
  return (
    <header className={styles.header}>
      <div className={styles['header-container']}>
        <h1 className={styles['header-title']}>💰 FinDash</h1>
        <div className={styles['header-controls']}>
          <button
            className={styles['dark-mode-toggle']}
            onClick={onToggleDarkMode}
            title="Toggle dark mode"
          >
            {isDarkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
          <select
            className={styles['role-select']}
            value={role}
            onChange={(e) => onRoleChange(e.target.value)}
          >
            <option value="viewer">👁️ Viewer</option>
            <option value="admin">⚙️ Admin</option>
          </select>
          <span className={styles['role-badge']}>
            {role === 'admin' ? '👤 Admin Mode' : '👁️ Viewer Mode'}
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;
