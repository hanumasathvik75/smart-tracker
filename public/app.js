const { useState, useEffect, useMemo } = React;
const { Chart: ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Tooltip, Legend } = window;
const { Line, Bar, Doughnut } = window.ChartJS2 || {};

// Register Chart.js elements
if (ChartJS && ChartJS.register) {
    ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Tooltip, Legend);
}

// ==================== LOGIN COMPONENT ====================
function Login({ onLogin, onSignup }) {
    const [isSignup, setIsSignup] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!username.trim() || !password.trim()) {
            alert('Please fill in all fields');
            return;
        }

        if (isSignup) {
            if (password !== confirmPassword) {
                alert('Passwords do not match');
                return;
            }
            if (onSignup(username, password)) {
                setUsername('');
                setPassword('');
                setConfirmPassword('');
                setIsSignup(false);
            }
        } else {
            if (onLogin(username, password)) {
                setUsername('');
                setPassword('');
            }
        }
    };

    return (
        <div className="login-container">
            <div className="login-box">
                <h1>💰 Expense Tracker</h1>
                <p className="subtitle">Manage your expenses smartly</p>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="username">Username</label>
                        <input
                            type="text"
                            id="username"
                            placeholder="Enter your username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    {isSignup && (
                        <div className="form-group">
                            <label htmlFor="confirmPassword">Confirm Password</label>
                            <input
                                type="password"
                                id="confirmPassword"
                                placeholder="Confirm your password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                            />
                        </div>
                    )}

                    <button type="submit" className="submit-btn">
                        {isSignup ? 'Sign Up' : 'Login'}
                    </button>
                </form>

                <div className="toggle-form">
                    <p>
                        {isSignup ? 'Already have an account?' : "Don't have an account?"}
                        <button
                            type="button"
                            className="toggle-btn"
                            onClick={() => setIsSignup(!isSignup)}
                        >
                            {isSignup ? 'Login' : 'Sign Up'}
                        </button>
                    </p>
                </div>

                <div className="demo-credentials">
                    <p>Demo Account:</p>
                    <small>Username: demo | Password: demo123</small>
                </div>
            </div>
        </div>
    );
}

// ==================== EXPENSE FORM COMPONENT ====================
function ExpenseForm({ onAddExpense, categories }) {
    const [formData, setFormData] = useState({
        description: '',
        amount: '',
        category: categories[0],
        date: new Date().toISOString().split('T')[0],
        notes: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.description.trim() || !formData.amount.trim()) {
            alert('Please fill in all required fields');
            return;
        }

        if (parseFloat(formData.amount) <= 0) {
            alert('Amount must be greater than 0');
            return;
        }

        onAddExpense({
            ...formData,
            amount: parseFloat(formData.amount)
        });

        setFormData({
            description: '',
            amount: '',
            category: categories[0],
            date: new Date().toISOString().split('T')[0],
            notes: ''
        });

        alert('Expense added successfully!');
    };

    return (
        <div className="expense-form-container">
            <h2>➕ Add Expense</h2>
            <form onSubmit={handleSubmit} className="expense-form">
                <div className="form-group">
                    <label htmlFor="description">Description *</label>
                    <input
                        type="text"
                        id="description"
                        name="description"
                        placeholder="e.g., Grocery shopping"
                        value={formData.description}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="amount">Amount (₹) *</label>
                    <input
                        type="number"
                        id="amount"
                        name="amount"
                        placeholder="0.00"
                        step="0.01"
                        value={formData.amount}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="category">Category *</label>
                    <select
                        id="category"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                    >
                        {categories.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="date">Date *</label>
                    <input
                        type="date"
                        id="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="notes">Notes</label>
                    <textarea
                        id="notes"
                        name="notes"
                        placeholder="Additional details..."
                        rows="3"
                        value={formData.notes}
                        onChange={handleChange}
                    />
                </div>

                <button type="submit" className="submit-btn">
                    Add Expense
                </button>
            </form>
        </div>
    );
}

// ==================== EXPENSE LIST COMPONENT ====================
function ExpenseList({ expenses, onDelete, onUpdate }) {
    const [editId, setEditId] = useState(null);
    const [editData, setEditData] = useState(null);
    const [sortBy, setSortBy] = useState('date');

    const handleEdit = (expense) => {
        setEditId(expense.id);
        setEditData({ ...expense });
    };

    const handleSave = (id) => {
        if (!editData.description.trim() || !editData.amount) {
            alert('Please fill in all fields');
            return;
        }
        onUpdate(id, {
            ...editData,
            amount: parseFloat(editData.amount)
        });
        setEditId(null);
        setEditData(null);
    };

    const handleCancel = () => {
        setEditId(null);
        setEditData(null);
    };

    const handleChange = (field, value) => {
        setEditData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const sortedExpenses = [...expenses].sort((a, b) => {
        if (sortBy === 'date') {
            return new Date(b.date) - new Date(a.date);
        } else if (sortBy === 'amount') {
            return b.amount - a.amount;
        }
        return 0;
    });

    return (
        <div className="expense-list-container">
            <div className="list-header">
                <h3>Recent Expenses</h3>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="sort-select">
                    <option value="date">Latest First</option>
                    <option value="amount">Highest Amount</option>
                </select>
            </div>

            {sortedExpenses.length === 0 ? (
                <div className="empty-state">
                    <p>No expenses yet. Add your first expense!</p>
                </div>
            ) : (
                <div className="expense-items">
                    {sortedExpenses.map(expense => (
                        <div key={expense.id} className="expense-item">
                            {editId === expense.id ? (
                                <div className="edit-mode">
                                    <input
                                        type="text"
                                        value={editData.description}
                                        onChange={(e) => handleChange('description', e.target.value)}
                                        className="edit-input"
                                    />
                                    <input
                                        type="number"
                                        value={editData.amount}
                                        onChange={(e) => handleChange('amount', e.target.value)}
                                        step="0.01"
                                        className="edit-input"
                                    />
                                    <input
                                        type="date"
                                        value={editData.date.split('T')[0]}
                                        onChange={(e) => handleChange('date', e.target.value)}
                                        className="edit-input"
                                    />
                                    <div className="edit-buttons">
                                        <button onClick={() => handleSave(expense.id)} className="save-btn">
                                            Save
                                        </button>
                                        <button onClick={handleCancel} className="cancel-btn">
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <div className="expense-info">
                                        <div>
                                            <p className="expense-description">{expense.description}</p>
                                            <small className="expense-date">
                                                {new Date(expense.date).toLocaleDateString('en-IN')}
                                            </small>
                                        </div>
                                        <span className="expense-category">{expense.category}</span>
                                    </div>
                                    <div className="expense-actions">
                                        <span className="expense-amount">₹{parseFloat(expense.amount).toFixed(2)}</span>
                                        <button
                                            onClick={() => handleEdit(expense)}
                                            className="edit-btn"
                                            title="Edit"
                                        >
                                            ✏️
                                        </button>
                                        <button
                                            onClick={() => onDelete(expense.id)}
                                            className="delete-btn"
                                            title="Delete"
                                        >
                                            🗑️
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

// ==================== CHARTS COMPONENT ====================
function Charts({ expenses, categories }) {
    const chartData = useMemo(() => {
        const categoryData = {};
        categories.forEach(cat => {
            categoryData[cat] = expenses
                .filter(exp => exp.category === cat)
                .reduce((sum, exp) => sum + parseFloat(exp.amount), 0);
        });

        const monthlyData = {};
        expenses.forEach(exp => {
            const date = new Date(exp.date);
            const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
            monthlyData[monthKey] = (monthlyData[monthKey] || 0) + parseFloat(exp.amount);
        });

        const sortedMonths = Object.keys(monthlyData).sort();
        const monthlyValues = sortedMonths.map(month => monthlyData[month]);

        return {
            categoryData,
            monthlyData: {
                labels: sortedMonths.map(m => {
                    const [year, month] = m.split('-');
                    const date = new Date(year, month - 1);
                    return date.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' });
                }),
                data: monthlyValues
            }
        };
    }, [expenses, categories]);

    const doughnutChartData = {
        labels: Object.keys(chartData.categoryData),
        datasets: [{
            data: Object.values(chartData.categoryData),
            backgroundColor: [
                '#667eea',
                '#764ba2',
                '#f093fb',
                '#4facfe',
                '#00f2fe',
                '#43e97b'
            ],
            borderColor: '#fff',
            borderWidth: 2
        }]
    };

    const barChartData = {
        labels: Object.keys(chartData.categoryData),
        datasets: [{
            label: 'Expense Amount (₹)',
            data: Object.values(chartData.categoryData),
            backgroundColor: [
                '#667eea',
                '#764ba2',
                '#f093fb',
                '#4facfe',
                '#00f2fe',
                '#43e97b'
            ],
            borderRadius: 5,
            borderWidth: 0
        }]
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: {
                display: true,
                position: 'bottom',
                labels: {
                    padding: 15,
                    font: { size: 12 },
                    color: '#333'
                }
            },
            tooltip: {
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                padding: 12,
                titleFont: { size: 13 },
                bodyFont: { size: 12 },
                borderColor: '#ddd',
                borderWidth: 1
            }
        }
    };

    return (
        <div className="charts-container">
            {expenses.length === 0 ? (
                <div className="empty-state">
                    <p>No data to display. Add expenses to see charts!</p>
                </div>
            ) : (
                <>
                    <div className="chart-wrapper">
                        <h3>Category Breakdown</h3>
                        <div className="chart-inner">
                            <canvas id="doughnutChart"></canvas>
                        </div>
                    </div>

                    <div className="chart-wrapper">
                        <h3>Expenses by Category</h3>
                        <div className="chart-inner">
                            <canvas id="barChart"></canvas>
                        </div>
                    </div>

                    <div className="summary-box">
                        <h3>Quick Summary</h3>
                        <div className="summary-grid">
                            {Object.entries(chartData.categoryData).map(([category, amount]) =>
                                amount > 0 && (
                                    <div key={category} className="summary-item">
                                        <span className="summary-category">{category}</span>
                                        <span className="summary-amount">₹{amount.toFixed(2)}</span>
                                    </div>
                                )
                            )}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}

// ==================== DASHBOARD COMPONENT ====================
function Dashboard({ user, onLogout, onUpdateExpenses }) {
    const [expenses, setExpenses] = useState(user.expenses || []);
    const [filterCategory, setFilterCategory] = useState('all');
    const [activeTab, setActiveTab] = useState('list');

    const categories = ['Food', 'Transportation', 'Entertainment', 'Utilities', 'Shopping', 'Other'];

    const handleAddExpense = (newExpense) => {
        const expense = {
            id: Date.now(),
            ...newExpense,
            date: new Date(newExpense.date)
        };
        const updatedExpenses = [...expenses, expense];
        setExpenses(updatedExpenses);
        onUpdateExpenses(updatedExpenses);
    };

    const handleDeleteExpense = (id) => {
        const updatedExpenses = expenses.filter(exp => exp.id !== id);
        setExpenses(updatedExpenses);
        onUpdateExpenses(updatedExpenses);
    };

    const handleUpdateExpense = (id, updatedExpense) => {
        const updatedExpenses = expenses.map(exp =>
            exp.id === id ? { ...updatedExpense, id } : exp
        );
        setExpenses(updatedExpenses);
        onUpdateExpenses(updatedExpenses);
    };

    const filteredExpenses = filterCategory === 'all'
        ? expenses
        : expenses.filter(exp => exp.category === filterCategory);

    const totalExpenses = filteredExpenses.reduce((sum, exp) => sum + parseFloat(exp.amount), 0);

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <div className="header-content">
                    <h1>💰 Expense Tracker</h1>
                    <div className="user-info">
                        <span className="username">Welcome, {user.username}</span>
                        <button onClick={onLogout} className="logout-btn">
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            <main className="dashboard-main">
                <div className="dashboard-grid">
                    <div className="left-section">
                        <div className="stats-box">
                            <h3>Total Expenses</h3>
                            <p className="total-amount">₹{totalExpenses.toFixed(2)}</p>
                            <small>{filteredExpenses.length} transactions</small>
                        </div>

                        <div className="tabs">
                            <button
                                className={`tab-btn ${activeTab === 'list' ? 'active' : ''}`}
                                onClick={() => setActiveTab('list')}
                            >
                                📋 Expenses
                            </button>
                            <button
                                className={`tab-btn ${activeTab === 'chart' ? 'active' : ''}`}
                                onClick={() => setActiveTab('chart')}
                            >
                                📊 Analytics
                            </button>
                        </div>

                        {activeTab === 'list' && (
                            <>
                                <div className="filter-section">
                                    <label>Filter by Category:</label>
                                    <select
                                        value={filterCategory}
                                        onChange={(e) => setFilterCategory(e.target.value)}
                                        className="filter-select"
                                    >
                                        <option value="all">All Categories</option>
                                        {categories.map(cat => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>
                                <ExpenseList
                                    expenses={filteredExpenses}
                                    onDelete={handleDeleteExpense}
                                    onUpdate={handleUpdateExpense}
                                />
                            </>
                        )}

                        {activeTab === 'chart' && (
                            <Charts expenses={expenses} categories={categories} />
                        )}
                    </div>

                    <div className="right-section">
                        <ExpenseForm onAddExpense={handleAddExpense} categories={categories} />
                    </div>
                </div>
            </main>
        </div>
    );
}

// ==================== MAIN APP COMPONENT ====================
function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [currentUser, setCurrentUser] = useState(null);
    const [users, setUsers] = useState([]);

    useEffect(() => {
        const savedUsers = localStorage.getItem('users');
        if (savedUsers) {
            setUsers(JSON.parse(savedUsers));
        }
    }, []);

    useEffect(() => {
        if (users.length > 0) {
            localStorage.setItem('users', JSON.stringify(users));
        }
    }, [users]);

    const handleLogin = (username, password) => {
        let user = users.find(u => u.username === username && u.password === password);
        
        if (user) {
            setIsLoggedIn(true);
            setCurrentUser(user);
            return true;
        } else {
            alert('Invalid credentials');
            return false;
        }
    };

    const handleSignup = (username, password) => {
        if (users.find(u => u.username === username)) {
            alert('Username already exists');
            return false;
        }
        
        const newUser = {
            id: Date.now(),
            username,
            password,
            expenses: []
        };
        
        setUsers([...users, newUser]);
        alert('Account created successfully! Please login.');
        return true;
    };

    const handleLogout = () => {
        setIsLoggedIn(false);
        setCurrentUser(null);
    };

    const updateUserExpenses = (expenses) => {
        const updatedUsers = users.map(u =>
            u.id === currentUser.id ? { ...u, expenses } : u
        );
        setUsers(updatedUsers);
        setCurrentUser({ ...currentUser, expenses });
    };

    return (
        <>
            {!isLoggedIn ? (
                <Login onLogin={handleLogin} onSignup={handleSignup} />
            ) : (
                <Dashboard
                    user={currentUser}
                    onLogout={handleLogout}
                    onUpdateExpenses={updateUserExpenses}
                />
            )}
        </>
    );
}

// ==================== REACT DOM RENDER ====================
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
