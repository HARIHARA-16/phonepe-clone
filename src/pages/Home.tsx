import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { authAPI } from '../services/api';

const Home: React.FC = () => {
  const { user, transactions } = useAuth();
  const [showBalanceModal, setShowBalanceModal] = useState(false);
  const [showBalance, setShowBalance] = useState(false);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  const recentTransactions = transactions.slice(0, 5);

  const services = [
    { name: 'Send Money', icon: '↗', path: '/send-money', color: 'bg-blue-100' },
    { name: 'Recharge', icon: '⟳', path: '/recharge', color: 'bg-purple-100' },
    { name: 'Pay Bills', icon: '₹', path: '/pay-bills', color: 'bg-yellow-100' },
    { name: 'Add Money', icon: '+', path: '/add-money', color: 'bg-pink-100' },
  ];

  const handleViewBalance = () => {
    setShowBalanceModal(true);
    setShowBalance(false);
    setPin('');
    setError('');
  };

  const handleVerifyPin = async () => {
    if (!pin || pin.length !== 4) {
      setError('Please enter a valid 4-digit PIN');
      return;
    }

    setIsVerifying(true);
    setError('');

    try {
      await authAPI.verifyPin(pin);
      setShowBalance(true);
      setShowBalanceModal(false);
      setPin('');
    } catch (err: any) {
      setError(err.message || 'Invalid PIN');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleCloseModal = () => {
    setShowBalanceModal(false);
    setPin('');
    setError('');
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="dashboard-container">
      {/* Header with Balance */}
      <div className="dashboard-hero">
        <div className="max-container">
          <div className="hero-header">
            <div>
              <p className="welcome-text">Welcome back,</p>
              <h1 className="user-name">{user?.name}</h1>
            </div>
            <Link to="/profile" className="profile-icon">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
              </svg>
            </Link>
          </div>

          <div className="balance-card">
            <p className="balance-label">Available Balance</p>
            {showBalance ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <h2 className="balance-amount">₹{user?.balance.toLocaleString()}</h2>
                <button 
                  onClick={() => setShowBalance(false)}
                  className="btn btn-secondary"
                  style={{ padding: '4px 12px', fontSize: '14px' }}
                >
                  Hide
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <h2 className="balance-amount">₹ ••••••</h2>
                <button 
                  onClick={handleViewBalance}
                  className="btn btn-secondary"
                  style={{ padding: '4px 12px', fontSize: '14px' }}
                >
                  View
                </button>
              </div>
            )}
            <p className="upi-id">UPI ID: {user?.upiId}</p>
          </div>
        </div>
      </div>

      {/* PIN Modal */}
      {showBalanceModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Verify PIN</h3>
              <button className="modal-close" onClick={handleCloseModal}>×</button>
            </div>
            <div className="modal-body">
              <p style={{ marginBottom: '16px', color: '#666' }}>
                Enter your 4-digit PIN to view balance
              </p>
              <div className="form-group">
                <input
                  type="password"
                  maxLength={4}
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Enter PIN"
                  className="form-input"
                  autoFocus
                />
              </div>
              {error && (
                <div className="alert alert-error" style={{ marginTop: '12px' }}>
                  {error}
                </div>
              )}
            </div>
            <div className="modal-footer">
              <button 
                onClick={handleCloseModal}
                className="btn btn-secondary"
                style={{ flex: 1 }}
              >
                Cancel
              </button>
              <button 
                onClick={handleVerifyPin}
                disabled={isVerifying}
                className="btn btn-primary"
                style={{ flex: 1 }}
              >
                {isVerifying ? 'Verifying...' : 'Verify'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Services Grid */}
      <div className="max-container services-section">
        <h3 className="section-title">Quick Services</h3>
        <div className="services-grid">
          {services.map((service) => (
            <Link
              key={service.name}
              to={service.path}
              className="service-card"
            >
              <div className="service-icon">{service.icon}</div>
              <div className="service-name">{service.name}</div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="max-container transactions-section">
        <div className="section-header">
          <h3 className="section-title">Recent Transactions</h3>
          <Link to="/transactions" className="view-all-link">
            View All
          </Link>
        </div>

        <div className="transactions-card">
          {recentTransactions.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">—</div>
              <p className="empty-title">No transactions yet</p>
              <p className="empty-description">Start making payments to see your history</p>
            </div>
          ) : (
            <div>
              {recentTransactions.map((transaction) => (
                <Link
                  key={transaction.id}
                  to={`/transaction/${transaction.id}`}
                  className="transaction-item"
                >
                  <div className="transaction-left">
                    <div className={`transaction-icon ${transaction.type}`}>
                      <span>
                        {transaction.type === 'credit' ? '↓' : '↑'}
                      </span>
                    </div>
                    <div className="transaction-info">
                      <p className="transaction-recipient">
                        {transaction.type === 'credit' ? transaction.sender : transaction.recipient}
                      </p>
                      <p className="transaction-description">{transaction.description}</p>
                      <p className="transaction-date">
                        {formatDate(transaction.date)} at {formatTime(transaction.date)}
                      </p>
                    </div>
                  </div>
                  <div className="transaction-right">
                    <p className={`transaction-amount ${transaction.type}`}>
                      {transaction.type === 'credit' ? '+' : '-'}₹{transaction.amount.toLocaleString()}
                    </p>
                    <p className="transaction-status">{transaction.status}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
