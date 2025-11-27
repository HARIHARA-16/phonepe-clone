import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { paymentAPI } from '../services/api';

const PayBills: React.FC = () => {
  const [billType, setBillType] = useState('electricity');
  const [provider, setProvider] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [upiPin, setUpiPin] = useState('');
  const [showPinModal, setShowPinModal] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { refreshUser, refreshTransactions } = useAuth();
  const navigate = useNavigate();

  const billTypes = [
    { value: 'electricity', label: 'Electricity', icon: '⚡︎' },
    { value: 'water', label: 'Water', icon: '〰' },
    { value: 'gas', label: 'Gas', icon: '◉' },
    { value: 'mobile', label: 'Postpaid Mobile', icon: '☎' },
    { value: 'dth', label: 'DTH', icon: '▣' },
    { value: 'broadband', label: 'Broadband', icon: '◈' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!provider || !accountNumber || !amount) {
      setError('Please fill in all fields');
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
      const response = await paymentAPI.payBill(
        billType,
        provider,
        accountNumber,
        parseFloat(amount),
        upiPin
      );

      if (response.success) {
        await refreshUser();
        await refreshTransactions();
        navigate('/payment-success', {
          state: {
            transaction: response.transaction,
            type: 'bill',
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
            ←
          </button>
          <h1 className="header-title">Pay Bills</h1>
        </div>
      </div>

      {/* Bill Type Selection */}
      <div className="payment-form-content">
        <p className="form-label">Select Bill Type:</p>
        <div className="bill-types-grid">
          {billTypes.map((type) => (
            <button
              key={type.value}
              type="button"
              onClick={() => setBillType(type.value)}
              className={`bill-type-btn ${billType === type.value ? 'active' : ''}`}
            >
              <span className="bill-type-icon">{type.icon}</span>
              <span className="bill-type-label">{type.label}</span>
            </button>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="payment-form">
          <div className="form-group">
            <label htmlFor="provider" className="form-label">
              Service Provider
            </label>
            <input
              type="text"
              id="provider"
              value={provider}
              onChange={(e) => setProvider(e.target.value)}
              placeholder="e.g., BSES, Airtel, ACT"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="accountNumber" className="form-label">
              Account/Consumer Number
            </label>
            <input
              type="text"
              id="accountNumber"
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value)}
              placeholder="Enter your account number"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="amount" className="form-label">
              Bill Amount (₹)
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
            className="btn btn-primary btn-full"
          >
            Pay Bill
          </button>
        </form>
      </div>

      {/* PIN Modal */}
      {showPinModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2 className="modal-title">Enter UPI PIN</h2>
            <p className="modal-description">
              Paying ₹{amount} to {provider}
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

export default PayBills;
