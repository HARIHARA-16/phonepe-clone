import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { paymentAPI } from '../services/api';

const Recharge: React.FC = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [upiPin, setUpiPin] = useState('');
  const [showPinModal, setShowPinModal] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { refreshUser, refreshTransactions } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!phoneNumber || !amount) {
      setError('Please fill in all fields');
      return;
    }

    if (parseFloat(amount) <= 0) {
      setError('Amount must be greater than 0');
      return;
    }

    setShowPinModal(true);
  };

  const handleConfirmRecharge = async () => {
    if (!upiPin || upiPin.length !== 4) {
      setError('Please enter a valid 4-digit PIN');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const response = await paymentAPI.recharge(phoneNumber, parseFloat(amount), 'Airtel', upiPin);

      if (response.success) {
        await refreshUser();
        await refreshTransactions();
        navigate('/payment-success', {
          state: {
            transaction: response.transaction,
            type: 'recharge',
          },
        });
      }
    } catch (err: any) {
      setError(err.message || 'Recharge failed. Please try again.');
      setShowPinModal(false);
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
          <h1 className="header-title">Mobile Recharge</h1>
        </div>
      </div>

      {/* Form */}
      <div className="payment-form-content">
        <form onSubmit={handleSubmit} className="payment-form">
          <div className="form-group">
            <label htmlFor="phoneNumber" className="form-label">
              Mobile Number
            </label>
            <input
              type="tel"
              id="phoneNumber"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="9876543210"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="amount" className="form-label">
              Recharge Amount (₹)
            </label>
            <input
              type="number"
              id="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0"
              min="1"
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
            className="btn btn-primary btn-full"
          >
            Continue
          </button>
        </form>

        {/* Popular Plans */}
        <div className="quick-amounts">
          <p className="quick-amounts-label">Popular Plans:</p>
          <div className="grid grid-cols-2 gap-3">
            {[
              { amount: 199, validity: '28 days', data: '1.5 GB/day' },
              { amount: 299, validity: '28 days', data: '2 GB/day' },
              { amount: 399, validity: '56 days', data: '2 GB/day' },
              { amount: 599, validity: '84 days', data: '2 GB/day' },
            ].map((plan) => (
              <button
                key={plan.amount}
                type="button"
                onClick={() => setAmount(plan.amount.toString())}
                className="quick-amount-btn"
                style={{ padding: '16px', textAlign: 'left' }}
              >
                <p style={{ fontWeight: 'bold', fontSize: '18px', color: 'var(--primary-purple)', marginBottom: '4px' }}>₹{plan.amount}</p>
                <p style={{ fontSize: '14px', color: 'var(--text-gray)', marginBottom: '2px' }}>{plan.data}</p>
                <p style={{ fontSize: '12px', color: 'var(--text-light)' }}>{plan.validity}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* PIN Modal */}
      {showPinModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2 className="modal-title">Enter UPI PIN</h2>
            <p className="modal-description">
              Recharge ₹{amount} for {phoneNumber}
            </p>

            <input
              type="password"
              value={upiPin}
              onChange={(e) => setUpiPin(e.target.value)}
              placeholder="Enter 4-digit PIN"
              maxLength={4}
              autoFocus
              className="form-input pin-input"
            />

            {error && (
              <div className="alert alert-error" style={{ marginBottom: '16px', fontSize: '14px' }}>
                {error}
              </div>
            )}

            <div className="modal-actions">
              <button
                onClick={() => {
                  setShowPinModal(false);
                  setUpiPin('');
                  setError('');
                }}
                disabled={isLoading}
                className="btn btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmRecharge}
                disabled={isLoading}
                className="btn btn-primary"
              >
                {isLoading ? 'Processing...' : 'Pay'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Recharge;
