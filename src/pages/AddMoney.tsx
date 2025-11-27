import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { userAPI } from '../services/api';

const AddMoney: React.FC = () => {
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { refreshUser, refreshTransactions } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!amount || parseFloat(amount) <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    setIsLoading(true);

    try {
      const response = await userAPI.addMoney(parseFloat(amount));

      if (response.success) {
        await refreshUser();
        await refreshTransactions();
        navigate('/');
      }
    } catch (err: any) {
      setError(err.message || 'Failed to add money. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="payment-form-container">
      {/* Header */}
      <div className="page-header">
        <div className="header-content">
          <button onClick={() => navigate(-1)} className="back-btn">
            ←
          </button>
          <h1 className="header-title">Add Money to Wallet</h1>
        </div>
      </div>

      {/* Form */}
      <div className="payment-form-content">
        <form onSubmit={handleSubmit} className="payment-form">
          <div className="form-group">
            <label htmlFor="amount" className="form-label">
              Enter Amount (₹)
            </label>
            <input
              type="number"
              id="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0"
              min="1"
              step="0.01"
              className="form-input amount-input"
            />
          </div>

          {error && (
            <div className="alert alert-error">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="btn btn-primary btn-full"
          >
            {isLoading ? 'Processing...' : 'Add Money'}
          </button>
        </form>

        {/* Quick Amount Buttons */}
        <div className="quick-amounts">
          <p className="quick-amounts-label">Quick amounts:</p>
          <div className="quick-amounts-grid">
            {[500, 1000, 2000, 5000].map((quickAmount) => (
              <button
                key={quickAmount}
                type="button"
                onClick={() => setAmount(quickAmount.toString())}
                className="quick-amount-btn"
              >
                ₹{quickAmount}
              </button>
            ))}
          </div>
        </div>

        {/* Info Section */}
        <div className="alert alert-info" style={{ marginTop: '24px' }}>
          <p>
            <strong>Note:</strong> This is a demo app. Money will be added instantly to your wallet
            without any actual bank transaction.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AddMoney;
