import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { paymentAPI } from '../services/api';

const SendMoney: React.FC = () => {
  const [amount, setAmount] = useState('');
  const [recipient, setRecipient] = useState('');
  const [description, setDescription] = useState('');
  const [upiPin, setUpiPin] = useState('');
  const [showPinModal, setShowPinModal] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { refreshUser, refreshTransactions } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!amount || !recipient) {
      setError('Please fill in all required fields');
      return;
    }

    if (parseFloat(amount) <= 0) {
      setError('Amount must be greater than 0');
      return;
    }

    setShowPinModal(true);
  };

  const handleConfirmPayment = async () => {
    if (!upiPin || upiPin.length !== 4) {
      setError('Please enter a valid 4-digit PIN');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const response = await paymentAPI.sendMoney(
        parseFloat(amount),
        recipient,
        description || 'Payment',
        upiPin
      );

      if (response.success) {
        await refreshUser();
        await refreshTransactions();
        navigate('/payment-success', {
          state: {
            transaction: response.transaction,
            type: 'sent',
          },
        });
      }
    } catch (err: any) {
      setError(err.message || 'Payment failed. Please try again.');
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
            <span>←</span>
          </button>
          <h1 className="header-title">Send Money</h1>
          <div style={{ width: '40px' }}></div>
        </div>
      </div>

      {/* Form */}
      <div className="payment-form-content">
        <form onSubmit={handleSubmit} className="payment-form">
          <div className="form-group">
            <label htmlFor="recipient" className="form-label">
              Recipient (Phone/UPI ID) *
            </label>
            <input
              type="text"
              id="recipient"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              placeholder="9876543210 or user@phonepe"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="amount" className="form-label">
              Amount (₹) *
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

          <div className="form-group">
            <label htmlFor="description" className="form-label">
              Description (Optional)
            </label>
            <input
              type="text"
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What's this payment for?"
              className="form-input"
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

        {/* Quick Amount Buttons */}
        <div className="quick-amounts">
          <label className="quick-amounts-label">Quick amounts:</label>
          <div className="quick-amounts-grid">
            {[100, 200, 500, 1000].map((quickAmount) => (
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
      </div>

      {/* PIN Modal */}
      {showPinModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2 className="modal-title">Enter UPI PIN</h2>
            <p className="modal-description">
              Sending ₹{amount} to {recipient}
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
              <div className="alert alert-error">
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
                onClick={handleConfirmPayment}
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

export default SendMoney;
