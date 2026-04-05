import React, { useContext, useState } from 'react';
import { FinanceContext } from '../context/FinanceContext';
import { useCurrency } from '../hooks/useCurrency';
import { FaWallet, FaArrowUp, FaArrowDown, FaStar, FaSpinner } from 'react-icons/fa';

const Dashboard = () => {
  const { transactions } = useContext(FinanceContext);
  const { rates, loading } = useCurrency('INR');
  const [currency, setCurrency] = useState('INR');

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, curr) => acc + Number(curr.amount), 0);

  const expenseTransactions = transactions.filter(t => t.type === 'expense');

  const totalExpense = expenseTransactions.reduce((acc, curr) => acc + Number(curr.amount), 0);

  const netBalance = totalIncome - totalExpense;

  const topCategory = expenseTransactions.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + Number(curr.amount);
    return acc;
  }, {});
  const topCategoryName = Object.keys(topCategory).length > 0 
    ? Object.keys(topCategory).reduce((a, b) => topCategory[a] > topCategory[b] ? a : b)
    : 'None';

  const convertAmount = (amount) => {
    if (currency === 'USD' && rates?.USD) return (amount * rates.USD).toLocaleString('en-US', { minimumFractionDigits: 2 });
    return amount.toLocaleString('en-IN', { minimumFractionDigits: 2 });
  };
  const sym = currency === 'USD' ? '$' : '₹';

  return (
    <div className="page-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 className="page-title">Financial Summary</h2>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
           {loading && <FaSpinner className="spin-animation" style={{ color: 'var(--text-card-muted)' }} />}
           <select className="form-control" style={{ width: 'auto', padding: '0.4rem 1rem' }} value={currency} onChange={e => setCurrency(e.target.value)}>
              <option value="INR">INR (₹)</option>
              <option value="USD">USD ($)</option>
           </select>
        </div>
      </div>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ color: 'var(--primary-color)', backgroundColor: 'rgba(59, 130, 246, 0.1)' }}>
            <FaWallet />
          </div>
          <div className="stat-details">
            <p>Net Balance</p>
            <h3>{sym}{convertAmount(netBalance)}</h3>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ color: 'var(--success-color)', backgroundColor: 'rgba(16, 185, 129, 0.1)' }}>
            <FaArrowUp />
          </div>
          <div className="stat-details">
            <p>Total Income</p>
            <h3 style={{ color: 'var(--success-color)' }}>{sym}{convertAmount(totalIncome)}</h3>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ color: '#fca5a5', backgroundColor: 'rgba(239, 68, 68, 0.1)' }}>
            <FaArrowDown />
          </div>
          <div className="stat-details">
            <p>Total Expenses</p>
            <h3 style={{ color: '#fca5a5' }}>{sym}{convertAmount(totalExpense)}</h3>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ color: '#f59e0b', backgroundColor: 'rgba(245, 158, 11, 0.1)' }}>
             <FaStar />
          </div>
          <div className="stat-details">
            <p>Top Category</p>
            <h3>{topCategoryName}</h3>
          </div>
        </div>
      </div>
      
      {transactions.length === 0 && (
         <div style={{ marginTop: '3rem', textAlign: 'center', color: 'var(--text-card-muted)' }}>
            <p>No data to summarize. Add some transactions to see your dashboard come to life!</p>
         </div>
      )}
    </div>
  );
};

export default Dashboard;
