import React, { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { v4 as uuidv4 } from 'uuid';
import { toast } from 'react-toastify';
import { FinanceContext } from '../context/FinanceContext';
import { useNavigate } from 'react-router-dom';

const schema = yup.object({
  title: yup.string().required('Title is required'),
  amount: yup.number().positive('Amount must be positive').required('Amount is required'),
  category: yup.string().required('Category is required'),
  date: yup.string().required('Date is required'),
  type: yup.string().oneOf(['income', 'expense']).required('Type is required'),
  notes: yup.string(),
  recurring: yup.boolean()
}).required();

const CATEGORIES = [
  'Food', 'Travel', 'Rent', 'Shopping', 'Entertainment', 'Health', 'Utilities', 'Subscriptions', 'Income'
];

const AddTransaction = () => {
  const { addTransaction } = useContext(FinanceContext);
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      type: 'expense',
      date: new Date().toISOString().split('T')[0],
      recurring: false
    }
  });

  const onSubmit = (data) => {
    const newTransaction = {
      ...data,
      id: uuidv4(),
    };
    addTransaction(newTransaction);
    toast.success('Transaction added successfully!');
    reset();
    navigate('/transactions');
  };

  return (
    <div className="page-container">
      <h2 className="page-title">Add Transaction</h2>
      
      <div className="form-card">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label>Title</label>
            <input type="text" className="form-control" {...register('title')} placeholder="e.g. Grocery Shopping" />
            <p className="error-text">{errors.title?.message}</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label>Amount (₹)</label>
              <input type="number" step="0.01" className="form-control" {...register('amount')} placeholder="0.00" />
              <p className="error-text">{errors.amount?.message}</p>
            </div>

            <div className="form-group">
              <label>Type</label>
              <select className="form-control" {...register('type')}>
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
              <p className="error-text">{errors.type?.message}</p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
             <div className="form-group">
              <label>Category</label>
              <select className="form-control" {...register('category')}>
                <option value="">Select Category</option>
                {CATEGORIES.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <p className="error-text">{errors.category?.message}</p>
            </div>

            <div className="form-group">
              <label>Date</label>
              <input type="date" className="form-control" {...register('date')} />
              <p className="error-text">{errors.date?.message}</p>
            </div>
          </div>

          <div className="form-group">
            <label>Notes (Optional)</label>
            <textarea className="form-control" {...register('notes')} placeholder="Add any extra details..."></textarea>
          </div>

          <div className="form-group">
            <label className="checkbox-label">
              <input type="checkbox" {...register('recurring')} />
              This is a recurring transaction
            </label>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Save Transaction
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddTransaction;
