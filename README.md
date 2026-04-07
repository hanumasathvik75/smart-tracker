# Smart Expense Tracker

A comprehensive expense tracking web application built with React.js. Track your daily expenses, categorize them, and visualize your spending with interactive charts.

## Features

✅ **User Authentication**
- Login and signup system
- User session management
- Data persistence per user

✅ **Expense Management**
- Add, edit, and delete expenses
- Categorize expenses (Food, Transportation, Entertainment, Utilities, Shopping, Other)
- Filter expenses by category
- Sort by date or amount
- Add detailed notes to expenses

✅ **Analytics & Charts**
- Doughnut chart for category breakdown
- Bar chart showing expenses by category
- Line chart for monthly spending trends
- Quick summary of expenses by category

✅ **User Interface**
- Clean, modern design with gradient backgrounds
- Responsive layout (mobile-friendly)
- Smooth transitions and hover effects
- Intuitive navigation

## Project Structure

```
smart-expense-tracker/
│
├── public/
│   ├── index.html          # Main HTML file
│   └── style.css           # Global styles
│
├── src/
│   ├── components/
│   │   ├── Login.js        # Login/Signup component
│   │   ├── Dashboard.js    # Main dashboard component
│   │   ├── ExpenseForm.js  # Add expense form
│   │   ├── ExpenseList.js  # Expense listing & editing
│   │   └── Charts.js       # Analytics charts component
│   │
│   ├── styles/
│   │   ├── App.css
│   │   ├── Login.css
│   │   ├── Dashboard.css
│   │   ├── ExpenseForm.css
│   │   ├── ExpenseList.css
│   │   └── Charts.css
│   │
│   ├── App.js             # Main App component
│   └── index.js           # React entry point
│
└── package.json           # Project dependencies
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Step 1: Navigate to Project Directory
```bash
cd smart-expense-tracker
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Start Development Server
```bash
npm start
```

The application will automatically open in your browser at `http://localhost:3000`

## Demo Account

For testing purposes, use these credentials:
- **Username:** demo
- **Password:** demo123

Or create a new account by clicking "Sign Up" on the login page.

## How to Use

1. **Login/Signup**
   - Create a new account or login with existing credentials
   - Your data is stored locally in the browser

2. **Add Expenses**
   - Fill in the expense form on the right sidebar
   - Enter description, amount, category, and date
   - Click "Add Expense" button

3. **View & Manage Expenses**
   - See all expenses in the list
   - Edit expenses by clicking the ✏️ icon
   - Delete expenses by clicking the 🗑️ icon
   - Filter by category using the dropdown
   - Sort by date or amount

4. **Analytics**
   - Switch to "Analytics" tab to see charts
   - View category breakdown (Doughnut chart)
   - See monthly trends (Line chart)
   - Compare expenses by category (Bar chart)

5. **Logout**
   - Click the "Logout" button to safely end your session

## Technology Stack

- **Frontend:** React.js
- **Charting:** Chart.js & react-chartjs-2
- **Styling:** CSS3 with gradients and animations
- **Storage:** Browser's localStorage API
- **Build Tool:** React Scripts

## Key Features Implementation

### Component-Based Architecture
- Each feature is encapsulated in its own component
- Easy to maintain and extend

### State Management
- Uses React hooks (useState, useEffect, useMemo)
- Efficient data updates and rendering

### Data Persistence
- All user data saved in localStorage
- Survives browser refresh
- Individual user data isolation

### Responsive Design
- Mobile-friendly interface
- Grid and flexbox layouts
- Media queries for different screen sizes

### Interactive Charts
- Real-time chart updates
- Smooth animations and transitions
- Responsive chart sizing

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Notes

- Data is stored in browser's localStorage (not synced across devices)
- Each user's data is kept separate
- Clear browser data will reset all expenses

## Future Enhancements

- Export expenses as CSV/PDF
- Budget setting and alerts
- Recurring expenses
- Multi-currency support
- Cloud sync with backend
- Mobile app with React Native

---

**Created for College Project - Smart Expense Tracker**
Version 1.0.0
