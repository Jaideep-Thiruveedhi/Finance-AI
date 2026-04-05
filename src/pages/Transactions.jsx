import React, { useState, useMemo } from 'react';
import { useTransactions } from '../hooks/useTransactions';
import { useDebounce } from '../hooks/useDebounce';
import TransactionCard from '../components/TransactionCard';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const CATEGORIES = [
  'Food', 'Travel', 'Rent', 'Shopping', 'Entertainment', 'Health', 'Utilities', 'Subscriptions', 'Income'
];

const Transactions = () => {
  const { transactions, deleteTransaction } = useTransactions();

  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 300);

  const [filterCategory, setFilterCategory] = useState('');
  const [filterType, setFilterType] = useState('');
  
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  // Sort states: { key: 'date' | 'amount' | 'category', order: 'asc' | 'desc' }
  const [sortConfig, setSortConfig] = useState({ key: 'date', order: 'desc' });

  const handleDelete = (id) => {
    if(window.confirm('Are you sure you want to delete this transaction?')) {
      deleteTransaction(id);
      toast.info('Transaction deleted');
    }
  };

  const processedTransactions = useMemo(() => {
    let result = [...transactions];

    // Search Filter
    if (debouncedSearch) {
      const lowerSearch = debouncedSearch.toLowerCase();
      result = result.filter(t => 
        t.title.toLowerCase().includes(lowerSearch) || 
        (t.notes && t.notes.toLowerCase().includes(lowerSearch))
      );
    }

    // Dropdown Filters
    if (filterCategory) {
      result = result.filter(t => t.category === filterCategory);
    }
    if (filterType) {
      result = result.filter(t => t.type === filterType);
    }
    
    // Date Range Filters
    if (dateFrom) {
      result = result.filter(t => new Date(t.date) >= new Date(dateFrom));
    }
    if (dateTo) {
      result = result.filter(t => new Date(t.date) <= new Date(dateTo));
    }

    // Sorting
    result.sort((a, b) => {
      let aValue = a[sortConfig.key];
      let bValue = b[sortConfig.key];

      if (sortConfig.key === 'amount') {
        aValue = Number(aValue);
        bValue = Number(bValue);
      } else if (sortConfig.key === 'date') {
        aValue = new Date(aValue).getTime();
        bValue = new Date(bValue).getTime();
      } else {
        aValue = String(aValue).toLowerCase();
        bValue = String(bValue).toLowerCase();
      }

      if (aValue < bValue) return sortConfig.order === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig.order === 'asc' ? 1 : -1;
      return 0;
    });

    return result;

  }, [transactions, debouncedSearch, filterCategory, filterType, dateFrom, dateTo, sortConfig]);

  return (
    <div className="page-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 className="page-title" style={{ marginBottom: 0 }}>All Transactions</h2>
        <Link to="/transactions/new" className="btn btn-primary">Add New</Link>
      </div>

      <div className="dashboard-card" style={{ marginBottom: '2rem', padding: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'flex-end' }}>
        <div style={{ flex: '1 1 200px' }}>
          <label style={{ fontSize: '0.85rem', color: 'var(--text-card-muted)', marginBottom: '0.5rem', display: 'block' }}>Search</label>
          <input 
            type="text" 
            className="form-control" 
            placeholder="Search by title or notes..." 
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>

        <div style={{ flex: '1 1 150px' }}>
          <label style={{ fontSize: '0.85rem', color: 'var(--text-card-muted)', marginBottom: '0.5rem', display: 'block' }}>Type</label>
          <select className="form-control" value={filterType} onChange={e => setFilterType(e.target.value)}>
            <option value="">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>

        <div style={{ flex: '1 1 150px' }}>
          <label style={{ fontSize: '0.85rem', color: 'var(--text-card-muted)', marginBottom: '0.5rem', display: 'block' }}>Category</label>
          <select className="form-control" value={filterCategory} onChange={e => setFilterCategory(e.target.value)}>
            <option value="">All Categories</option>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        
        <div style={{ flex: '1 1 120px' }}>
          <label style={{ fontSize: '0.85rem', color: 'var(--text-card-muted)', marginBottom: '0.5rem', display: 'block' }}>From Date</label>
          <input type="date" className="form-control" value={dateFrom} onChange={e => setDateFrom(e.target.value)} />
        </div>
        
        <div style={{ flex: '1 1 120px' }}>
          <label style={{ fontSize: '0.85rem', color: 'var(--text-card-muted)', marginBottom: '0.5rem', display: 'block' }}>To Date</label>
          <input type="date" className="form-control" value={dateTo} onChange={e => setDateTo(e.target.value)} />
        </div>

        <div style={{ flex: '1 1 150px' }}>
          <label style={{ fontSize: '0.85rem', color: 'var(--text-card-muted)', marginBottom: '0.5rem', display: 'block' }}>Sort By</label>
          <select 
            className="form-control" 
            value={`${sortConfig.key}-${sortConfig.order}`} 
            onChange={e => {
              const [key, order] = e.target.value.split('-');
              setSortConfig({ key, order });
            }}
          >
            <option value="date-desc">Newest First</option>
            <option value="date-asc">Oldest First</option>
            <option value="amount-desc">Amount: High to Low</option>
            <option value="amount-asc">Amount: Low to High</option>
            <option value="category-asc">Category (A-Z)</option>
          </select>
        </div>
      </div>
      
      {processedTransactions.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)' }}>
          <h3 style={{ color: 'var(--text-muted)' }}>No transactions found</h3>
          <p style={{ marginTop: '0.5rem', marginBottom: '1.5rem' }}>Adjust your filters or start by adding a new record.</p>
        </div>
      ) : (
        <motion.div layout className="grid-list">
          <AnimatePresence>
            {processedTransactions.map(tx => (
              <motion.div
                key={tx.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <TransactionCard transaction={tx} onDelete={handleDelete} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
};

export default Transactions;
