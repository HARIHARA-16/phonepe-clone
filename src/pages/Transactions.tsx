import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const Transactions: React.FC = () => {
  const { transactions } = useAuth();
  const navigate = useNavigate();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  const groupedTransactions = transactions.reduce((acc, transaction) => {
    const date = formatDate(transaction.date);
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(transaction);
    return acc;
  }, {} as Record<string, typeof transactions>);

  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="page-header">
        <div className="header-content">
          <button onClick={() => navigate(-1)} className="back-btn">
            <span className="text-2xl">←</span>
          </button>
          <h1 className="header-title">Transaction History</h1>
        </div>
      </div>

      {/* Transactions List */}
      <div className="p-6">
        {transactions.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">📝</span>
            <p className="empty-title">No transactions yet</p>
            <p className="empty-description">Your transaction history will appear here</p>
          </div>
        ) : (
          <div className="space-y-6">
            {Object.entries(groupedTransactions).map(([date, txns]) => (
              <div key={date}>
                <h3 className="text-sm font-semibold text-gray-600 mb-3 px-2">{date}</h3>
                <div className="transactions-card">
                  {txns.map((transaction) => (
                    <Link
                      key={transaction.id}
                      to={`/transaction/${transaction.id}`}
                      className="transaction-item"
                    >
                      <div className="transaction-left">
                        <div
                          className={`transaction-icon ${
                            transaction.type === 'credit' ? 'bg-green-100' : 'bg-red-100'
                          }`}
                        >
                          <span className="text-xl">
                            {transaction.type === 'credit' ? '📥' : '📤'}
                          </span>
                        </div>
                        <div className="transaction-info">
                          <p className="transaction-recipient">
                            {transaction.type === 'credit' ? transaction.sender : transaction.recipient}
                          </p>
                          <p className="transaction-description">{transaction.description}</p>
                          <p className="transaction-date">{formatTime(transaction.date)}</p>
                        </div>
                      </div>
                      <div className="transaction-right">
                        <p
                          className={`transaction-amount ${
                            transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                          }`}
                        >
                          {transaction.type === 'credit' ? '+' : '-'}₹
                          {transaction.amount.toLocaleString()}
                        </p>
                        <p className="transaction-status">{transaction.status}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Transactions;
