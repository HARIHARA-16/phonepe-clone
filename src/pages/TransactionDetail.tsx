import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const TransactionDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { transactions } = useAuth();
  const navigate = useNavigate();

  const transaction = transactions.find((t) => t.id === id);

  if (!transaction) {
    return (
      <div className="dashboard-container">
        <div className="empty-state">
          <p className="empty-title">Transaction not found</p>
          <button
            onClick={() => navigate('/')}
            className="btn btn-primary"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  const getStatusColor = () => {
    switch (transaction.status) {
      case 'success':
        return '#10b981';
      case 'pending':
        return '#f59e0b';
      case 'failed':
        return '#ef4444';
      default:
        return '#6b7280';
    }
  };

  const getStatusIcon = () => {
    switch (transaction.status) {
      case 'success':
        return '✓';
      case 'pending':
        return '⏳';
      case 'failed':
        return '✗';
      default:
        return '?';
    }
  };

  const getTransactionTitle = () => {
    if (transaction.type === 'credit') {
      return transaction.sender ? `Received from ${transaction.sender}` : 'Money Received';
    } else {
      return transaction.recipient ? `Sent to ${transaction.recipient}` : 'Money Sent';
    }
  };

  return (
    <div className="transaction-detail-page">
      {/* Header */}
      <div className="transaction-detail-header">
        <button onClick={() => navigate('/')} className="back-btn-detail">
          <span>←</span>
        </button>
        <h1 className="transaction-detail-title">Transaction Details</h1>
        <div style={{ width: '40px' }}></div> {/* Spacer for centering */}
      </div>

      {/* Main Content */}
      <div className="transaction-detail-content">
        <div className="transaction-detail-card">
          {/* Status Icon */}
          <div className="transaction-status-icon" style={{ backgroundColor: `${getStatusColor()}20` }}>
            <span style={{ color: getStatusColor() }}>{getStatusIcon()}</span>
          </div>

          {/* Status Message */}
          <h2 className="transaction-status-title" style={{ color: getStatusColor() }}>
            {transaction.status === 'success' && 'Payment Successful'}
            {transaction.status === 'pending' && 'Payment Pending'}
            {transaction.status === 'failed' && 'Payment Failed'}
          </h2>

          {/* Amount */}
          <div className="transaction-detail-amount">
            <span className={transaction.type === 'credit' ? 'amount-credit' : 'amount-debit'}>
              {transaction.type === 'credit' ? '+' : '-'}₹{transaction.amount.toLocaleString('en-IN')}
            </span>
          </div>

          {/* Transaction Title */}
          <p className="transaction-detail-subtitle">{getTransactionTitle()}</p>

          {/* Divider */}
          <div className="transaction-detail-divider"></div>

          {/* Details Section */}
          <div className="transaction-info-section">
            <h3 className="transaction-info-header">Transaction Information</h3>
            
            <div className="transaction-info-grid">
              {/* Type */}
              <div className="transaction-info-item">
                <div className="info-icon">💳</div>
                <div className="info-content">
                  <span className="info-label">Transaction Type</span>
                  <span className="info-value">{transaction.type === 'credit' ? 'Money Received' : 'Money Sent'}</span>
                </div>
              </div>

              {/* Category */}
              {transaction.category && (
                <div className="transaction-info-item">
                  <div className="info-icon">📂</div>
                  <div className="info-content">
                    <span className="info-label">Category</span>
                    <span className="info-value">{transaction.category}</span>
                  </div>
                </div>
              )}

              {/* Recipient */}
              {transaction.recipient && (
                <div className="transaction-info-item">
                  <div className="info-icon">👤</div>
                  <div className="info-content">
                    <span className="info-label">Recipient</span>
                    <span className="info-value">{transaction.recipient}</span>
                  </div>
                </div>
              )}

              {/* Sender */}
              {transaction.sender && (
                <div className="transaction-info-item">
                  <div className="info-icon">👤</div>
                  <div className="info-content">
                    <span className="info-label">Sender</span>
                    <span className="info-value">{transaction.sender}</span>
                  </div>
                </div>
              )}

              {/* Description */}
              <div className="transaction-info-item">
                <div className="info-icon">📝</div>
                <div className="info-content">
                  <span className="info-label">Description</span>
                  <span className="info-value">{transaction.description}</span>
                </div>
              </div>

              {/* Date */}
              <div className="transaction-info-item">
                <div className="info-icon">📅</div>
                <div className="info-content">
                  <span className="info-label">Date</span>
                  <span className="info-value">{formatDate(transaction.date)}</span>
                </div>
              </div>

              {/* Time */}
              <div className="transaction-info-item">
                <div className="info-icon">⏰</div>
                <div className="info-content">
                  <span className="info-label">Time</span>
                  <span className="info-value">{formatTime(transaction.date)}</span>
                </div>
              </div>

              {/* Status */}
              <div className="transaction-info-item">
                <div className="info-icon">🔔</div>
                <div className="info-content">
                  <span className="info-label">Status</span>
                  <span className="info-value" style={{ color: getStatusColor(), fontWeight: 600 }}>
                    {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                  </span>
                </div>
              </div>

              {/* Transaction ID */}
              <div className="transaction-info-item transaction-id-item">
                <div className="info-icon">#️⃣</div>
                <div className="info-content">
                  <span className="info-label">Transaction ID</span>
                  <span className="info-value transaction-id">{transaction.id}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="transaction-detail-actions">
            <button className="btn btn-primary btn-action">
              <span>📄</span>
              <span>Download Receipt</span>
            </button>
            <button className="btn btn-secondary btn-action">
              <span>⚠️</span>
              <span>Report Issue</span>
            </button>
            <button className="btn btn-outline btn-action" onClick={() => navigate('/')}>
              <span>🏠</span>
              <span>Back to Home</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionDetail;
