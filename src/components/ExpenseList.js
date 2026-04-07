import React, { useState } from 'react';
import '../styles/ExpenseList.css';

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

export default ExpenseList;
