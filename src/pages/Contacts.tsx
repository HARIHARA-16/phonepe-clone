import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { contactAPI } from '../services/api';
import type { Contact } from '../types';

const Contacts: React.FC = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadContacts();
  }, []);

  const loadContacts = async () => {
    setIsLoading(true);
    try {
      const data = await contactAPI.getAll();
      setContacts(data);
    } catch (error) {
      console.error('Failed to load contacts:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    
    if (query.trim() === '') {
      loadContacts();
      return;
    }

    try {
      const allContacts = await contactAPI.getAll();
      const results = allContacts.filter(contact =>
        contact.name.toLowerCase().includes(query.toLowerCase()) ||
        contact.phoneNumber.includes(query)
      );
      setContacts(results);
    } catch (error) {
      console.error('Search failed:', error);
    }
  };

  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="page-header">
        <div className="header-content">
          <button onClick={() => navigate(-1)} className="back-btn">
            <span className="text-2xl">←</span>
          </button>
          <h1 className="header-title">Contacts</h1>
        </div>
        
        {/* Search Bar */}
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search contacts..."
          className="form-input"
        />
      </div>

      {/* Contacts List */}
      <div className="p-6">
        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-gray-500">Loading contacts...</p>
          </div>
        ) : contacts.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">👥</span>
            <p className="empty-title">No contacts found</p>
          </div>
        ) : (
          <div className="transactions-card">
            {contacts.map((contact) => (
              <button
                key={contact.id}
                onClick={() => navigate('/send-money', { state: { contact } })}
                className="transaction-item"
              >
                <div className="transaction-left">
                  <div className="transaction-icon">
                    {contact.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="transaction-info">
                    <p className="transaction-recipient">{contact.name}</p>
                    <p className="transaction-description">{contact.phoneNumber}</p>
                    {contact.upiId && (
                      <p className="text-xs text-gray-400">{contact.upiId}</p>
                    )}
                  </div>
                </div>
                <span className="text-phonepe-purple text-xl">→</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Contacts;
