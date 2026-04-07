import React, { useState, useEffect } from 'react';
import ExpenseForm from './ExpenseForm';
import ExpenseList from './ExpenseList';
import Charts from './Charts';
import '../styles/Dashboard.css';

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

export default Dashboard;
