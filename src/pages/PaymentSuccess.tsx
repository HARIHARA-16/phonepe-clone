import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { Transaction } from '../types';

const PaymentSuccess: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { transaction, type } = location.state as { transaction: Transaction; type: string };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="success-page">
      <div className="success-card">
        {/* Success Icon */}
        <div className="flex justify-center mb-6">
          <div className="success-icon">
            <span className="text-6xl">✓</span>
          </div>
        </div>

        {/* Success Message */}
        <div className="text-center mb-8">
          <h1 className="success-title">Payment Successful!</h1>
          <p className="success-message">
            {type === 'recharge' && 'Your mobile recharge was successful'}
            {type === 'sent' && 'Money sent successfully'}
            {type === 'bill' && 'Bill payment completed'}
          </p>
        </div>

        {/* Amount */}
        <div className="success-amount-card">
          <p className="text-sm opacity-90 mb-1">Amount Paid</p>
          <p className="text-4xl font-bold">₹{transaction.amount.toLocaleString()}</p>
        </div>

        {/* Transaction Details */}
        <div className="details-list">
          {transaction.recipient && (
            <div className="detail-item">
              <span className="detail-label">To</span>
              <span className="detail-value">{transaction.recipient}</span>
            </div>
          )}
          <div className="detail-item">
            <span className="detail-label">Transaction ID</span>
            <span className="detail-value">{transaction.id}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Date & Time</span>
            <span className="detail-value">{formatDate(transaction.date)}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={() => navigate('/')}
            className="btn btn-primary"
          >
            Back to Home
          </button>
          <button
            onClick={() => navigate(`/transaction/${transaction.id}`)}
            className="btn btn-secondary"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;
