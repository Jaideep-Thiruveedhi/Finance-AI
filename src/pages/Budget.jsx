import React, { useContext, useState } from 'react';
import { FinanceContext } from '../context/FinanceContext';
import { FaWallet, FaCheckCircle } from 'react-icons/fa';
import { toast } from 'react-toastify';

const Budget = () => {
  const { transactions, budget, setBudget } = useContext(FinanceContext);
  const [budgetInput, setBudgetInput] = useState(budget?.monthlyBudget || 50000);

  // Focus computation on expenses across all records
  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, curr) => acc + Number(curr.amount), 0);
  
  const currentMonthlyBudget = budget?.monthlyBudget || 50000;
  const percentageUsed = currentMonthlyBudget > 0 ? (totalExpense / currentMonthlyBudget) * 100 : 0;
  const remainingBudget = Math.max(0, currentMonthlyBudget - totalExpense);

  let progressColor = 'var(--success-color)';
  if (percentageUsed > 75) progressColor = 'var(--warning-color)';
  if (percentageUsed > 90) progressColor = 'var(--danger-color)';

  const handleUpdateBudget = (e) => {
    e.preventDefault();
    if (budgetInput < 0) {
      toast.error('Budget cannot be negative');
      return;
    }
    setBudget({ monthlyBudget: Number(budgetInput) });
    toast.success('Budget limit updated successfully!');
  };

  return (
    <div className="page-container">
      <h2 className="page-title">Budget Tracking</h2>

      <div className="stats-grid" style={{ marginBottom: '3rem' }}>
        <div className="stat-card" style={{ display: 'block', padding: '2.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '1.5rem' }}>
            <div>
              <p style={{ color: 'var(--text-card-muted)', textTransform: 'uppercase', fontSize: '0.85rem', fontWeight: 600 }}>Total Spent</p>
              <h3 style={{ fontSize: '2.5rem', marginTop: '0.5rem' }}>₹{totalExpense.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</h3>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ color: 'var(--text-card-muted)', fontSize: '0.9rem' }}>out of ₹{currentMonthlyBudget.toLocaleString('en-IN')}</p>
            </div>
          </div>

          <div style={{ width: '100%', height: '16px', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '99px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
            <div 
              style={{
                height: '100%',
                width: `${Math.min(percentageUsed, 100)}%`,
                backgroundColor: progressColor,
                transition: 'width 0.5s ease-out, background-color 0.5s',
              }}
            />
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', fontSize: '0.9rem' }}>
            <span style={{ color: percentageUsed > 100 ? 'var(--danger-color)' : 'var(--text-card-muted)' }}>
              {percentageUsed > 100 ? 'Over budget!' : `${percentageUsed.toFixed(1)}% used`}
            </span>
            <span style={{ color: 'var(--success-color)' }}>
              ₹{remainingBudget.toLocaleString('en-IN')} remaining
            </span>
          </div>
        </div>

        <div className="dashboard-card" style={{ margin: 0, height: '100%' }}>
          <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FaWallet style={{ color: 'var(--primary-color)' }} /> Modify Budget
          </h3>
          <form onSubmit={handleUpdateBudget}>
            <div className="form-group">
              <label>Monthly Budget Limit (₹)</label>
              <input 
                type="number" 
                className="form-control" 
                value={budgetInput} 
                onChange={(e) => setBudgetInput(e.target.value)}
                min="0"
                step="1000"
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
              <FaCheckCircle /> Update Limit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Budget;
