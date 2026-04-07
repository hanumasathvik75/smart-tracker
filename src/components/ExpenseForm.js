import React, { useState } from 'react';
import '../styles/ExpenseForm.css';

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

export default ExpenseForm;
