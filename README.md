# FinDash - Finance Dashboard UI

A clean and responsive Finance Dashboard built with React and Recharts. This dashboard provides a comprehensive overview of your personal finances with interactive charts, transaction management, and insightful analytics.

![Dashboard Preview](https://img.shields.io/badge/React-18.2-blue) ![Vite](https://img.shields.io/badge/Vite-5.0-green) ![License](https://img.shields.io/badge/License-MIT-yellow)

## 🎯 Features

### 1. **Dashboard Overview**
- 📊 Summary cards displaying Total Balance, Income, and Expenses
- 📈 Balance Trend Chart (Line chart showing 12-month trend)
- 🍰 Spending Breakdown Chart (Pie chart by category)
- 📊 Monthly Comparison Chart (Bar chart showing income vs expenses)

### 2. **Transactions Management**
- 📋 Complete transaction list with date, amount, category, and type
- 🔍 **Search functionality** - Search by description or category
- 📁 **Category Filtering** - Filter transactions by category
- 📊 **Type Filtering** - Filter by income or expense
- 🔄 **Sorting Options** - Sort by date (newest/oldest) or amount (high/low)
- ✨ Transaction count display showing filtered results

### 3. **Role-Based Access Control**
- **👁️ Viewer Mode**: Read-only access to all data
- **⚙️ Admin Mode**: Full access to add, edit, and delete transactions
- 🔄 Role switcher in the header for easy switching

### 4. **Financial Insights**
- 🏆 **Highest Spending Category** - Displays your top spending category with amount
- 📊 **Monthly Comparison** - Compares current vs previous month income and expenses with percentage changes
- 📈 **Top 5 Categories** - Visual breakdown of your top 5 spending categories with percentage bars

### 5. **Advanced Features**
- 💾 **localStorage Persistence** - All data is saved locally and persists across sessions
- 🌙 **Dark Mode Toggle** - Switch between light and dark themes
- ✏️ **Edit Transactions** (Admin only) - Modify transaction details inline
- 🗑️ **Delete Transactions** (Admin only) - Remove transactions with confirmation
- 📱 **Fully Responsive Design** - Optimized for mobile, tablet, and desktop
- ✨ **Smooth Animations** - Subtle transitions and hover effects throughout

## 🚀 Quick Start

### Prerequisites
- Node.js 14.0 or higher
- npm or yarn package manager

### Installation

1. **Clone or extract the project**
   ```bash
   cd findash
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - The app will start at `http://localhost:5173`
   - Open this URL in your web browser

### Build for Production

```bash
npm run build
```

The build files will be generated in the `dist` folder.

## 📁 Project Structure

```
findash/
├── src/
│   ├── components/
│   │   ├── Header.jsx              # Navigation header with role switcher
│   │   ├── Header.module.css       # Header styles
│   │   ├── Dashboard.jsx           # Dashboard with cards and charts
│   │   ├── Dashboard.module.css    # Dashboard styles
│   │   ├── SummaryCard.jsx         # Reusable summary card component
│   │   ├── SummaryCard.module.css  # Summary card styles
│   │   ├── Transactions.jsx        # Transaction list with filters
│   │   ├── Transactions.module.css # Transaction styles
│   │   ├── Insights.jsx            # Financial insights section
│   │   └── Insights.module.css     # Insights styles
│   ├── data/
│   │   └── mockData.js             # Mock transaction data
│   ├── utils/
│   │   └── calculations.js         # Utility functions for calculations
│   ├── App.jsx                     # Main app component
│   ├── App.css                     # Global app styles
│   ├── index.css                   # Global styles and CSS variables
│   └── main.jsx                    # React entry point
├── index.html                      # HTML template
├── vite.config.js                # Vite configuration
├── package.json                  # Dependencies and scripts
└── README.md                     # This file

```

## 🎨 Features Breakdown

### Dashboard Section
- **Summary Cards**: Quick overview of key financial metrics
- **Balance Trend**: Visualize how your balance has changed over 12 months
- **Spending Breakdown**: Pie chart showing expense distribution by category
- **Monthly Comparison**: Compare income vs expenses trends month-over-month

### Transactions Section
- **Advanced Filtering System**:
  - Search bar for description/category search
  - Category dropdown filter
  - Transaction type filter (Income/Expense)
  - Multiple sort options
  - Reset filters button
- **Transaction Details**:
  - Date, Description, Category, Amount, and Type
  - Color-coded amounts (green for income, red for expenses)
- **Admin Actions** (when in Admin mode):
  - Inline edit functionality
  - Delete with confirmation
  - Real-time updates

### Insights Section
- **Highest Spending Category**: Shows which category you spend the most on
- **Monthly Comparison**: Compares current month to previous month with trend indicators
- **Top 5 Categories**: Visual breakdown of your biggest spending categories

## 🎥 How to Use

### Switching Roles
1. Click the role dropdown in the header (top right)
2. Select either "👁️ Viewer" or "⚙️ Admin"
3. In Admin mode, you'll see edit and delete buttons for each transaction

### Filtering Transactions
1. Use the search box to find transactions by description or category
2. Select a category from the Category dropdown
3. Filter by transaction type (Income/Expense)
4. Sort by date or amount
5. Click "Reset Filters" to clear all filters

### Editing Transactions (Admin only)
1. Click the "✎ Edit" button on any transaction
2. Modify the description, category, or amount
3. Click "✓ Save" to save or "✕ Cancel" to discard changes

### Dark Mode
1. Click the "🌙 Dark" button in the header
2. The entire app will switch to dark theme
3. Your preference is saved locally

## 💾 Data Persistence

All changes are automatically saved to your browser's localStorage:
- **Transactions**: All transaction data persists across sessions
- **Role**: Your last selected role is remembered
- **Dark Mode**: Your theme preference is saved

To clear all data and reset to defaults:
1. Open browser Developer Tools (F12)
2. Go to Storage > Local Storage
3. Delete entries: `transactions`, `role`, `darkMode`
4. Refresh the page

## 📊 Mock Data

The app comes with 12 pre-loaded transactions for demonstration:
- Monthly salary and freelance income
- Various expense categories (Rent, Groceries, Utilities, etc.)
- 12 months of balance history

Feel free to edit or delete these transactions to see the app in action!

## 🎨 Customization

### Changing Colors
Edit CSS variables in `src/index.css`:
```css
:root {
  --primary: #3b82f6;
  --success: #10b981;
  --danger: #ef4444;
  /* ... more variables ... */
}
```

### Adding New Categories
Edit `src/data/mockData.js`:
```javascript
export const categories = [
  'Salary',
  'Freelance',
  'Your New Category',
  // ... more categories ...
];
```

### Modifying Charts
Edit chart configuration in `src/components/Dashboard.jsx`:
- Change chart colors in the `COLORS` array
- Adjust chart dimensions by changing `height` prop
- Customize tooltip content in the `Tooltip` component

## 🛠️ Technologies Used

- **React 18.2** - UI library
- **Recharts 2.10** - Charting library
- **Vite 5.0** - Build tool and dev server
- **CSS Modules** - Scoped component styling
- **localStorage API** - Data persistence

## 📱 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🚀 Performance

- Lazy calculations using `useMemo` hook
- Optimized re-renders with React best practices
- CSS modules for scoped styling
- Responsive images and charts

## 🔒 Privacy

- All data stays in your browser
- No server communication
- No analytics or tracking
- Open source code

## 📝 Sample Use Cases

1. **Personal Finance Tracking**: Monitor your income and expenses
2. **Budget Planning**: Identify your highest spending categories
3. **Financial Goals**: Track progress with monthly comparisons
4. **Expense Analysis**: Find spending patterns and opportunities to save

## 🐛 Known Limitations

- Mock data only (no backend integration)
- No multi-user support
- Data limited to browser storage
- No data export/import functionality

## 🎓 Learning Value

This project demonstrates:
- React hooks (useState, useEffect, useMemo)
- Component composition and reusability
- CSS modules for styling
- Data filtering and sorting
- Chart visualization with Recharts
- localStorage for persistence
- Responsive design principles
- Role-based access control

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements!

---

**Made with ❤️ for finance enthusiasts**

Enjoy exploring your finances with FinDash! 💰
