import React from 'react';
import { FaUsers, FaLink, FaTelegram, FaCalendarAlt, FaEye } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { formatNumber, formatDate } from '../services/api';

const GroupCard = ({ item, index }) => {
  const handleJoinGroup = () => {
    if (item.telegramLink) {
      window.open(item.telegramLink, '_blank', 'noopener,noreferrer');
    }
  };

  const getTypeIcon = () => {
    return item.type === 'channel' ? '📢' : '👥';
  };

  return (
    <motion.div
      className="group-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ y: -5, boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
    >
      <div className="group-header">
        <div className="group-icon">
          <span className="type-icon">{getTypeIcon()}</span>
        </div>
        <div className="group-title">
          <h3 className="group-name" title={item.name}>
            {item.name}
          </h3>
          <div className="group-meta">
            <span className="group-type">{item.type}</span>
            {item.isVerified && (
              <span className="verified-badge" title="Verified Group">
                ✓
              </span>
            )}
          </div>
        </div>
        <span className="group-category" title={item.category?.name}>
          {item.category?.icon || '📁'} {item.category?.name || 'Uncategorized'}
        </span>
      </div>
      
      <p className="group-description" title={item.description}>
        {item.description || 'No description available.'}
      </p>
      
      <div className="group-stats">
        <div className="stat" title="Member Count">
          <FaUsers className="stat-icon" />
          <span>{formatNumber(item.memberCount || 0)} members</span>
        </div>
        <div className="stat" title="Last Updated">
          <FaCalendarAlt className="stat-icon" />
          <span>{formatDate(item.lastUpdated || item.createdAt)}</span>
        </div>
        {item.views && (
          <div className="stat" title="Views">
            <FaEye className="stat-icon" />
            <span>{formatNumber(item.views)} views</span>
          </div>
        )}
      </div>
      
      {item.keywords && item.keywords.length > 0 && (
        <div className="group-keywords">
          {item.keywords.slice(0, 4).map((keyword, idx) => (
            <span key={idx} className="keyword-tag" title={keyword}>
              {keyword}
            </span>
          ))}
          {item.keywords.length > 4 && (
            <span className="keyword-more">+{item.keywords.length - 4}</span>
          )}
        </div>
      )}
      
      <div className="group-footer">
        <span className={`status-badge ${item.isActive ? 'active' : 'inactive'}`}>
          {item.isActive ? '🟢 Active' : '🔴 Inactive'}
        </span>
        <div className="group-actions">
          <button 
            className="btn btn-sm btn-secondary"
            onClick={() => window.open(`https://t.me/${item.username}`, '_blank')}
            title="Open in Telegram"
          >
            <FaLink /> Link
          </button>
          <button className="join-button" onClick={handleJoinGroup}>
            <FaTelegram /> Join
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default GroupCard;