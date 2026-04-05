import React, { useContext } from 'react';
import { FinanceContext } from '../context/FinanceContext';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid, LineChart, Line } from 'recharts';
import { format, parseISO } from 'date-fns';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316'];

const Analytics = () => {
  const { transactions } = useContext(FinanceContext);

  // 1. Prepare Data for Pie Chart (Expenses by Category)
  const expenseTransactions = transactions.filter(t => t.type === 'expense');
  
  const categoryMap = expenseTransactions.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + Number(curr.amount);
    return acc;
  }, {});
  
  const pieData = Object.keys(categoryMap).map(key => ({
    name: key,
    value: categoryMap[key]
  })).sort((a, b) => b.value - a.value);

  // 2. Prepare Data for Bar Chart (Income vs Expense)
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, curr) => acc + Number(curr.amount), 0);
    
  const totalExpense = expenseTransactions.reduce((acc, curr) => acc + Number(curr.amount), 0);

  const barData = [
    { name: 'Cash Flow', Income: totalIncome, Expense: totalExpense }
  ];

  // 3. Prepare Data for Line Chart (Monthly Spending Trend)
  const dateMap = expenseTransactions.reduce((acc, curr) => {
    const monthStr = format(parseISO(curr.date), 'yyyy-MM');
    acc[monthStr] = (acc[monthStr] || 0) + Number(curr.amount);
    return acc;
  }, {});

  const lineData = Object.keys(dateMap).map(monthStr => ({
    rawDate: monthStr,
    date: format(parseISO(`${monthStr}-01`), 'MMM yyyy'),
    Amount: dateMap[monthStr]
  })).sort((a, b) => new Date(a.rawDate) - new Date(b.rawDate));

  if (transactions.length === 0) {
    return (
      <div className="page-container">
        <h2 className="page-title">Analytics</h2>
        <div style={{ textAlign: 'center', marginTop: '4rem', color: 'var(--text-card-muted)' }}>
          <p>No transactions found. Add some data to begin analyzing your spending patterns.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <h2 className="page-title">Analytics Dashboard</h2>

      <div className="stats-grid">
        {/* Pie Chart: Expenses by Category */}
        <div className="dashboard-card" style={{ margin: 0, height: '100%' }}>
          <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Top Expenses by Category</h3>
          {pieData.length > 0 ? (
            <div style={{ width: '100%', height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip 
                    formatter={(value) => `₹${value.toLocaleString()}`}
                    contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', borderRadius: '8px' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '0.85rem' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <p style={{ color: 'var(--text-card-muted)' }}>No expense data to display.</p>
          )}
        </div>

        {/* Bar Chart: Income vs Expense Flow */}
        <div className="dashboard-card" style={{ margin: 0, height: '100%' }}>
          <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Income vs Expense Flow</h3>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--text-card-muted)" axisLine={false} tickLine={false} />
                <YAxis stroke="var(--text-card-muted)" axisLine={false} tickLine={false} tickFormatter={(value) => `₹${value/1000}k`} />
                <RechartsTooltip 
                  formatter={(value) => `₹${value.toLocaleString()}`}
                  cursor={{fill: 'rgba(255,255,255,0.02)'}}
                  contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', borderRadius: '8px' }}
                />
                <Legend wrapperStyle={{ fontSize: '0.85rem' }} />
                <Bar dataKey="Income" fill="var(--success-color)" radius={[4, 4, 0, 0]} barSize={40} />
                <Bar dataKey="Expense" fill="#fca5a5" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Line Chart: Daily Spending Trend */}
      <div className="dashboard-card" style={{ margin: '1.5rem 0 0 0', maxWidth: 'none' }}>
        <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Daily Spending Trend</h3>
        {lineData.length > 0 ? (
          <div style={{ width: '100%', height: 350 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="date" stroke="var(--text-card-muted)" axisLine={false} tickLine={false} minTickGap={20} />
                <YAxis stroke="var(--text-card-muted)" axisLine={false} tickLine={false} />
                <RechartsTooltip 
                  formatter={(value) => `₹${value.toLocaleString()}`}
                  contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', borderRadius: '8px' }}
                />
                <Line type="monotone" dataKey="Amount" stroke="var(--primary-color)" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p style={{ color: 'var(--text-card-muted)' }}>No trend data available.</p>
        )}
      </div>
    </div>
  );
};

export default Analytics;
