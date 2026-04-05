import React from 'react';
import { FaArrowUp, FaArrowDown, FaTrash, FaSync, FaEdit } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const TransactionCard = ({ transaction, onDelete }) => {
  const isIncome = transaction.type === 'income';
  const navigate = useNavigate();

  return (
    <div className="transaction-card">
      <div className="tx-left">
        <div className={`tx-icon ${isIncome ? 'income' : 'expense'}`}>
          {isIncome ? <FaArrowUp /> : <FaArrowDown />}
        </div>
        <div className="tx-details">
          <h4>
            {transaction.title}
            {transaction.recurring && (
              <span style={{ marginLeft: '8px', fontSize: '0.8rem', color: '#3b82f6' }} title="Recurring">
                <FaSync />
              </span>
            )}
          </h4>
          <p>{transaction.category} • {new Date(transaction.date).toLocaleDateString()}</p>
          {transaction.notes && <p style={{ fontStyle: 'italic', marginTop: '0.25rem', opacity: 0.7 }}>{transaction.notes}</p>}
        </div>
      </div>
      
      <div className="tx-right">
        <div className={`tx-amount ${isIncome ? 'income' : 'expense'}`}>
          {isIncome ? '+' : '-'}₹{Number(transaction.amount).toLocaleString('en-IN')}
        </div>
        <div className="tx-actions" style={{ display: 'flex', gap: '0.5rem' }}>
          <button onClick={() => navigate(`/transactions/edit/${transaction.id}`)} title="Edit transaction">
            <FaEdit />
          </button>
          <button onClick={() => onDelete(transaction.id)} title="Delete transaction">
            <FaTrash />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TransactionCard;
