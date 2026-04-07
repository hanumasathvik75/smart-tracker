import React, { useMemo } from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Tooltip,
    Legend
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import '../styles/Charts.css';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Tooltip,
    Legend
);

function Charts({ expenses, categories }) {
    const chartData = useMemo(() => {
        // Category-wise breakdown
        const categoryData = {};
        categories.forEach(cat => {
            categoryData[cat] = expenses
                .filter(exp => exp.category === cat)
                .reduce((sum, exp) => sum + parseFloat(exp.amount), 0);
        });

        // Monthly data for line chart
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

    const lineChartData = {
        labels: chartData.monthlyData.labels,
        datasets: [{
            label: 'Monthly Expenses',
            data: chartData.monthlyData.data,
            borderColor: '#667eea',
            backgroundColor: 'rgba(102, 126, 234, 0.1)',
            borderWidth: 2,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#667eea',
            pointBorderColor: '#fff',
            pointBorderWidth: 2,
            pointRadius: 5,
            pointHoverRadius: 7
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

    const lineOptions = {
        ...chartOptions,
        scales: {
            y: {
                beginAtZero: true,
                ticks: { color: '#666', font: { size: 11 } },
                grid: { color: '#eee', drawBorder: false }
            },
            x: {
                ticks: { color: '#666', font: { size: 11 } },
                grid: { color: '#eee', drawBorder: false }
            }
        }
    };

    const barOptions = {
        ...chartOptions,
        scales: {
            y: {
                beginAtZero: true,
                ticks: { color: '#666', font: { size: 11 } },
                grid: { color: '#eee', drawBorder: false }
            },
            x: {
                ticks: { color: '#666', font: { size: 11 } },
                grid: { display: false }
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
                            <Doughnut data={doughnutChartData} options={chartOptions} />
                        </div>
                    </div>

                    <div className="chart-wrapper">
                        <h3>Expenses by Category</h3>
                        <div className="chart-inner">
                            <Bar data={barChartData} options={barOptions} />
                        </div>
                    </div>

                    {chartData.monthlyData.labels.length > 0 && (
                        <div className="chart-wrapper">
                            <h3>Monthly Trend</h3>
                            <div className="chart-inner">
                                <Line data={lineChartData} options={lineOptions} />
                            </div>
                        </div>
                    )}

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

export default Charts;
