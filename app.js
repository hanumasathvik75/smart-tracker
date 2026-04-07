let transactions = JSON.parse(localStorage.getItem('smartspend_txns')) || [];
let currentType = 'expense';
let pieChart = null;
let barChart = null;

const categoryIcons = {
  Food: '🍔',
  Transport: '🚌',
  Education: '📚',
  Entertainment: '🎮',
  Shopping: '🛍️',
  Health: '💊',
  Other: '📦'
};

document.addEventListener('DOMContentLoaded', () => {
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('date').value = today;
  renderAll();
});

function setType(type) {
  currentType = type;
  document.getElementById('btnExpense').classList.toggle('active', type === 'expense');
  document.getElementById('btnIncome').classList.toggle('active', type === 'income');
}

function addTransaction() {
  const desc = document.getElementById('desc').value.trim();
  const amount = parseFloat(document.getElementById('amount').value);
  const category = document.getElementById('category').value;
  const date = document.getElementById('date').value;

  if (!desc || isNaN(amount) || amount <= 0 || !date) {
    alert('Please fill in all fields correctly!');
    return;
  }

  const txn = {
    id: Date.now(),
    desc,
    amount,
    category,
    type: currentType,
    date
  };

  transactions.unshift(txn);
  saveData();
  renderAll();
  showSmartTip(txn);

  document.getElementById('desc').value = '';
  document.getElementById('amount').value = '';
}

function deleteTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
  saveData();
  renderAll();
}

function clearAll() {
  if (confirm('Delete all transactions? This cannot be undone.')) {
    transactions = [];
    saveData();
    renderAll();
  }
}

function saveData() {
  localStorage.setItem('smartspend_txns', JSON.stringify(transactions));
}

function getFilteredList() {
  const cat = document.getElementById('filterCat').value;
  const type = document.getElementById('filterType').value;
  return transactions.filter(t => {
    return (cat === 'All' || t.category === cat) && (type === 'All' || t.type === type);
  });
}

function renderAll() {
  renderSummary();
  renderList();
  renderPieChart();
  renderBarChart();
}

function renderSummary() {
  const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const bal = income - expense;

  document.getElementById('totalIncome').textContent = '₹' + income.toLocaleString('en-IN');
  document.getElementById('totalExpense').textContent = '₹' + expense.toLocaleString('en-IN');
  const balEl = document.getElementById('balance');
  balEl.textContent = '₹' + bal.toLocaleString('en-IN');
  balEl.style.color = bal >= 0 ? '#22c55e' : '#f43f5e';
}

function renderList() {
  const list = getFilteredList();
  const container = document.getElementById('txnList');

  if (list.length === 0) {
    container.innerHTML = '<div class="empty-msg">😅 No transactions found. Add one above!</div>';
    return;
  }

  container.innerHTML = list.map(t => `
    <div class="txn-item">
      <div class="txn-left">
        <span class="txn-icon">${categoryIcons[t.category]}</span>
        <div>
          <div class="txn-desc">${t.desc}</div>
          <div class="txn-meta">${t.category} · ${formatDate(t.date)}</div>
        </div>
      </div>
      <div class="txn-right">
        <span class="txn-amount ${t.type}">${t.type === 'income' ? '+' : '-'}₹${t.amount.toLocaleString('en-IN')}</span>
        <button class="delete-btn" onclick="deleteTransaction(${t.id})">🗑️</button>
      </div>
    </div>
  `).join('');
}

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function renderPieChart() {
  const expenses = transactions.filter(t => t.type === 'expense');
  const catTotals = {};
  expenses.forEach(t => {
    catTotals[t.category] = (catTotals[t.category] || 0) + t.amount;
  });

  const labels = Object.keys(catTotals);
  const data = Object.values(catTotals);
  const colors = ['#5c6ef8','#f43f5e','#22c55e','#f59e0b','#8b5cf6','#06b6d4','#fb923c'];

  const ctx = document.getElementById('pieChart').getContext('2d');
  if (pieChart) pieChart.destroy();

  if (labels.length === 0) {
    ctx.clearRect(0, 0, 300, 300);
    pieChart = null;
    return;
  }

  pieChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [{
        data,
        backgroundColor: colors.slice(0, labels.length),
        borderWidth: 2,
        borderColor: '#fff'
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            font: { family: 'Poppins', size: 12 },
            padding: 12
          }
        }
      }
    }
  });
}

function renderBarChart() {
  const months = {};
  transactions.forEach(t => {
    const key = t.date.slice(0, 7);
    if (!months[key]) months[key] = { income: 0, expense: 0 };
    months[key][t.type] += t.amount;
  });

  const sortedKeys = Object.keys(months).sort();
  const labels = sortedKeys.map(k => {
    const [y, m] = k.split('-');
    return new Date(y, m - 1).toLocaleString('en-IN', { month: 'short', year: '2-digit' });
  });

  const incomeData = sortedKeys.map(k => months[k].income || 0);
  const expenseData = sortedKeys.map(k => months[k].expense || 0);

  const ctx = document.getElementById('barChart').getContext('2d');
  if (barChart) barChart.destroy();

  barChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        {
          label: 'Income',
          data: incomeData,
          backgroundColor: '#22c55e',
          borderRadius: 6
        },
        {
          label: 'Expense',
          data: expenseData,
          backgroundColor: '#f43f5e',
          borderRadius: 6
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            font: { family: 'Poppins', size: 12 },
            padding: 12
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            font: { family: 'Poppins', size: 11 },
            callback: val => '₹' + val
          }
        },
        x: {
          ticks: { font: { family: 'Poppins', size: 11 } }
        }
      }
    }
  });
}

function showSmartTip(txn) {
  const tipEl = document.getElementById('smartTip');
  tipEl.classList.remove('hidden');

  const expenses = transactions.filter(t => t.type === 'expense');
  const total = expenses.reduce((s, t) => s + t.amount, 0);
  const catTotal = expenses.filter(t => t.category === txn.category).reduce((s, t) => s + t.amount, 0);
  const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);

  let tip = '';

  if (txn.type === 'income') {
    tip = `💡 Income added! You now have ₹${(income - total).toLocaleString('en-IN')} left. Save at least 20% of your income!`;
  } else if (txn.category === 'Food' && catTotal > 2000) {
    tip = `🍔 You've spent ₹${catTotal.toLocaleString('en-IN')} on Food this month. Try cooking at home to save more!`;
  } else if (txn.category === 'Entertainment' && catTotal > 1000) {
    tip = `🎮 ₹${catTotal.toLocaleString('en-IN')} on Entertainment! Balance is key — consider free activities too.`;
  } else if (income > 0 && total / income > 0.8) {
    tip = `⚠️ You've spent ${Math.round(total / income * 100)}% of your income! Time to slow down on expenses.`;
  } else if (txn.category === 'Education') {
    tip = `📚 Great investment! Education spending is always worth it. Keep learning!`;
  } else {
    tip = `✅ Transaction added! Total expenses: ₹${total.toLocaleString('en-IN')}. Stay on budget!`;
  }

  tipEl.textContent = tip;

  setTimeout(() => {
    tipEl.classList.add('hidden');
  }, 5000);
}