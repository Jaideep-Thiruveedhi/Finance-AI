import React from 'react';
import { Link } from 'react-router-dom';
import { useCurrency } from '../hooks/useCurrency';

const Home = () => {
  const { rates, loading, error } = useCurrency('INR');

  return (
    <div className="page-container" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', minHeight: '80vh', gap: '2rem' }}>
      <div className="dashboard-card" style={{ maxWidth: '540px', textAlign: 'left', margin: 0 }}>
        <span className="hero-pill">Vite + React Setup</span>
        <h1 className="hero-title">Personal Finance &<br/>Expense Analytics App</h1>
        <p className="hero-subtitle" style={{ marginBottom: '2rem' }}>
          Core libraries are installed and the project is ready for routing, forms, charts, state management, and UI work.
        </p>
        <Link to="/transactions" className="btn btn-primary">
          View Transactions
        </Link>
      </div>

      <div className="dashboard-card" style={{ maxWidth: '340px', flex: 1, margin: 0 }}>
        <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>🌍 Global Exchange Rates</h3>
        {loading ? (
          <p style={{ color: 'var(--text-card-muted)' }}>Fetching live rates...</p>
        ) : error ? (
          <p style={{ color: 'var(--danger-color)' }}>{error}</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)' }}>
              <span>USD</span>
              <strong>₹{(1/rates.USD).toFixed(2)}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)' }}>
              <span>EUR</span>
              <strong>₹{(1/rates.EUR).toFixed(2)}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)' }}>
              <span>GBP</span>
              <strong>₹{(1/rates.GBP).toFixed(2)}</strong>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-card-muted)', marginTop: '0.5rem' }}>Base: INR • Powered by Exchangerate-API</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
