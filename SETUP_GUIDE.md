# Setup Guide - FinDash Finance Dashboard

This guide will walk you through setting up and running FinDash on your local machine.

## System Requirements

- **Node.js**: v14.0.0 or higher
- **npm**: v6.0.0 or higher (comes with Node.js)
- **Modern Browser**: Chrome, Firefox, Safari, or Edge (last 2 versions)

## Installation Steps

### Step 1: Install Node.js

If you don't have Node.js installed:

1. Visit [nodejs.org](https://nodejs.org)
2. Download the LTS (Long Term Support) version
3. Run the installer and follow the prompts
4. Verify installation:
   ```bash
   node --version
   npm --version
   ```

### Step 2: Navigate to Project Directory

```bash
cd findash
```

### Step 3: Install Dependencies

Install all required packages:

```bash
npm install
```

This will install:
- React 18.2
- Recharts 2.10
- Vite 5.0
- Build tools and development dependencies

⏱️ This may take 2-5 minutes depending on your internet speed.

### Step 4: Start Development Server

```bash
npm run dev
```

You should see output like:
```
VITE v5.0.0  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  press h to show help
```

### Step 5: Open in Browser

1. Open your web browser
2. Navigate to `http://localhost:5173/`
3. FinDash should load successfully

🎉 You're all set!

## First Time Using FinDash

### Initial Data
The app comes preloaded with 12 sample transactions. You can:
- View all transactions in the Transactions section
- See charts and insights based on the sample data
- Edit or delete transactions (in Admin mode)

### Switching to Admin Mode
1. Click the role dropdown (top right)
2. Select "⚙️ Admin"
3. Edit and delete buttons now appear on transactions

### Try These Actions
1. ✅ **Filter transactions** - Use the search bar and dropdowns
2. ✅ **Sort transactions** - Click the "Sort By" dropdown
3. ✅ **View charts** - See balance trend, spending breakdown
4. ✅ **Check insights** - View highest spending and monthly comparison
5. ✅ **Toggle dark mode** - Click "🌙 Dark" button
6. ✅ **Edit a transaction** (Admin) - Click "✎ Edit" on any row
7. ✅ **Delete a transaction** (Admin) - Click "🗑 Delete"

## Development Commands

### Run Development Server
```bash
npm run dev
```
Starts the development server with hot reload enabled.

### Build for Production
```bash
npm run build
```
Creates an optimized production build in the `dist/` folder.

### Preview Production Build
```bash
npm run preview
```
Serves the production build locally for testing.

## Project Structure Explained

```
findash/
├── src/                          # Source code
│   ├── components/               # React components
│   │   ├── Header.jsx           # Top navigation bar
│   │   ├── Dashboard.jsx        # Charts and summary cards
│   │   ├── SummaryCard.jsx      # Reusable card component
│   │   ├── Transactions.jsx     # Transaction list with filters
│   │   ├── Insights.jsx         # Financial insights
│   │   └── *.module.css         # CSS modules for each component
│   ├── data/
│   │   └── mockData.js          # Sample transaction data
│   ├── utils/
│   │   └── calculations.js      # Helper functions
│   ├── App.jsx                  # Main app component
│   ├── App.css                  # App-level styles
│   ├── index.css                # Global styles and themes
│   └── main.jsx                 # React app entry point
├── index.html                   # HTML page template
├── vite.config.js              # Vite configuration
├── package.json                # Dependencies list
├── package-lock.json           # Dependency lock file
├── README.md                   # Full documentation
└── .gitignore                  # Files to ignore in git
```

## Understanding the Data Flow

1. **App.jsx** - Main component that manages state
2. **localStorage** - Data persists between sessions
3. **Components** - Display data and handle user interactions
4. **Utilities** - Calculate and filter data
5. **Mock Data** - Initial sample transactions

## Key Features Walkthrough

### Feature 1: Dashboard
- **Summary Cards**: Shows totals for balance, income, expenses
- **Charts**: Visual representation of financial data
- **Real-time**: Updates when transactions are edited

### Feature 2: Transactions
- **List**: All transactions display below filters
- **Search**: Find transactions by description or category
- **Filter**: Narrow down by category, type
- **Sort**: Reorder by date or amount
- **Edit**: Change transaction details (Admin only)
- **Delete**: Remove transactions (Admin only)

### Feature 3: Insights
- **Highest Spending**: Shows your top expense category
- **Monthly Comparison**: Compares current vs previous month
- **Category Breakdown**: Shows top 5 spending categories

### Feature 4: UI Features
- **Dark Mode**: Toggle between light and dark themes
- **Role Switching**: Switch between Viewer and Admin
- **Responsive**: Works on all screen sizes

## Customization Guide

### Change the App Title
Edit `index.html`:
```html
<title>Your Dashboard Name - Finance Dashboard</title>
```

### Change Colors
Edit `src/index.css` CSS variables:
```css
:root {
  --primary: #3b82f6;        /* Change main color */
  --success: #10b981;        /* Green for income */
  --danger: #ef4444;         /* Red for expenses */
  /* ... more colors ... */
}
```

### Add More Mock Data
Edit `src/data/mockData.js`:
```javascript
export const initialTransactions = [
  {
    id: 13,
    date: '2024-03-16',
    amount: 100,
    category: 'Entertainment',
    type: 'expense',
    description: 'Concert tickets',
  },
  // Add more here...
];
```

### Add New Categories
Edit `src/data/mockData.js`:
```javascript
export const categories = [
  'Salary',
  'Your New Category',
  // ... other categories
];
```

## Troubleshooting

### Issue: "npm: command not found"
**Solution**: Install Node.js from nodejs.org

### Issue: Port 5173 already in use
**Solution**: 
```bash
# Vite will automatically use a different port
# Or kill the process using port 5173
```

### Issue: Data not persisting between sessions
**Solution**: 
1. Check if localStorage is enabled in browser
2. Clear browser cache and try again
3. Check browser console for errors (F12)

### Issue: Charts not displaying
**Solution**:
1. Check browser console for errors
2. Ensure Recharts is installed: `npm install recharts`
3. Try hard refresh (Ctrl+Shift+R)

### Issue: Slow performance
**Solution**:
1. Close other browser tabs
2. Clear browser cache
3. Rerun `npm install` and restart dev server

## Data Management

### Reset All Data to Defaults
1. **In Browser**: Open DevTools (F12) → Storage → Local Storage → Delete `transactions`
2. **In Code**: Edit initial transactions in `src/data/mockData.js`

### Export Transactions
```javascript
// Add this to browser console to export data as JSON
const data = JSON.parse(localStorage.getItem('transactions'));
console.log(JSON.stringify(data, null, 2));
```

### Import Transactions
```javascript
// Add this to browser console to import data
const transactions = [{ /* transaction data */ }];
localStorage.setItem('transactions', JSON.stringify(transactions));
location.reload();
```

## Performance Tips

1. **Clear Cache**: Monthly clear browser cache for optimal performance
2. **Fewer Transactions**: App works best with < 1000 transactions
3. **Browser**: Use latest Chrome or Firefox for best experience
4. **Disk Space**: Requires ~150MB for node_modules

## Browser DevTools

Open DevTools with **F12** to:
- 🔍 Inspect components
- 📊 See console errors/warnings
- 💾 View localStorage data
- 🌐 Use Network tab for debugging
- ⚡ Check performance

## Next Steps

1. ✅ Familiarize yourself with all features
2. ✅ Try editing and deleting transactions
3. ✅ Explore different filters and sorts
4. ✅ Customize colors and categories
5. ✅ Share with others or deploy online

## Deployment Options

### Option 1: Netlify (Recommended for beginners)
1. Push project to GitHub
2. Visit [netlify.com](https://netlify.com)
3. Connect your GitHub repo
4. Auto-deploys on every push

### Option 2: Vercel
1. Push project to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your project
4. Deploy instantly

### Option 3: Docker
```bash
docker build -t findash .
docker run -p 3000:80 findash
```

## Getting Help

1. Check the [README.md](./README.md) for usage documentation
2. Look at source code comments
3. Check browser console for error messages (F12)
4. Review the project structure section above

## Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Recharts Documentation](https://recharts.org)
- [JavaScript MDN](https://developer.mozilla.org/en-US/)

---

**Happy coding! 💰📊**
