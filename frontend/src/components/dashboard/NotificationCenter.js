import React, { useState, useEffect } from 'react';
import { Bell, X, Check, Filter, Trash2 } from 'lucide-react';

const NotificationCenter = ({ notifications = [], onMarkRead, onClearAll }) => {
  const [filter, setFilter] = useState('all');
  const [showAll, setShowAll] = useState(false);

  // Request notification permission on mount
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission().then((permission) => {
        console.log('Notification permission:', permission);
      });
    }
  }, []);

  const getNotificationIcon = (type) => {
    const icons = {
      premium_reminder: '💳',
      claim_update: '✅',
      health_tip: '🏥',
      government_scheme: '🏛️',
      policy_expiry: '⏰',
      seasonal_alert: '🌤️',
      general: '🔔'
    };
    return icons[type] || icons.general;
  };

  const getNotificationColor = (type) => {
    const colors = {
      premium_reminder: 'bg-blue-50 border-blue-200',
      claim_update: 'bg-green-50 border-green-200',
      health_tip: 'bg-purple-50 border-purple-200',
      government_scheme: 'bg-amber-50 border-amber-200',
      policy_expiry: 'bg-red-50 border-red-200',
      seasonal_alert: 'bg-cyan-50 border-cyan-200',
      general: 'bg-gray-50 border-gray-200'
    };
    return colors[type] || colors.general;
  };

  const filteredNotifications = notifications.filter(notification => {
    if (filter === 'all') return true;
    if (filter === 'unread') return !notification.read;
    if (filter === 'read') return notification.read;
    return notification.type === filter;
  });

  const displayedNotifications = showAll ? filteredNotifications : filteredNotifications.slice(0, 5);
  const unreadCount = notifications.filter(n => !n.read).length;

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const notificationTime = new Date(timestamp);
    const diffMs = now - notificationTime;
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  const handleMarkRead = (notificationId) => {
    if (onMarkRead) {
      onMarkRead(notificationId);
    }
  };

  const handleClearAll = () => {
    if (onClearAll) {
      onClearAll();
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg border max-w-md w-full">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-gray-600" />
            <h3 className="font-semibold text-gray-900">Notifications</h3>
            {unreadCount > 0 && (
              <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                {unreadCount}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setFilter(filter === 'unread' ? 'all' : 'unread')}
              className="p-1 hover:bg-gray-100 rounded-full transition-colors"
              title="Filter unread"
            >
              <Filter className="w-4 h-4 text-gray-500" />
            </button>
            <button
              onClick={handleClearAll}
              className="p-1 hover:bg-gray-100 rounded-full transition-colors"
              title="Clear all"
            >
              <Trash2 className="w-4 h-4 text-gray-500" />
            </button>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex gap-2 mt-3 overflow-x-auto">
          {['all', 'unread', 'premium_reminder', 'claim_update', 'health_tip'].map((filterType) => (
            <button
              key={filterType}
              onClick={() => setFilter(filterType)}
              className={`px-3 py-1 text-xs font-medium rounded-full whitespace-nowrap transition-colors ${
                filter === filterType
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {filterType.charAt(0).toUpperCase() + filterType.slice(1).replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Notifications List */}
      <div className="max-h-96 overflow-y-auto">
        {displayedNotifications.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <Bell className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <p>No notifications found</p>
          </div>
        ) : (
          displayedNotifications.map((notification) => (
            <div
              key={notification.id}
              className={`p-4 border-b border-gray-100 last:border-b-0 transition-all hover:bg-gray-50 ${
                !notification.read ? 'bg-blue-50/30' : ''
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 text-xl">
                  {getNotificationIcon(notification.type)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className={`text-sm font-medium ${!notification.read ? 'text-gray-900' : 'text-gray-700'}`}>
                      {notification.title}
                    </h4>
                    {!notification.read && (
                      <button
                        onClick={() => handleMarkRead(notification.id)}
                        className="flex-shrink-0 p-1 hover:bg-gray-200 rounded-full transition-colors"
                        title="Mark as read"
                      >
                        <Check className="w-3 h-3 text-gray-500" />
                      </button>
                    )}
                  </div>
                  
                  <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                    {notification.message}
                  </p>
                  
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-gray-500">
                      {formatTimeAgo(notification.timestamp)}
                    </span>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getNotificationColor(notification.type)} text-gray-700`}>
                      {notification.type.replace('_', ' ')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      {filteredNotifications.length > 5 && (
        <div className="p-4 border-t border-gray-200">
          <button
            onClick={() => setShowAll(!showAll)}
            className="w-full text-center text-sm text-blue-600 hover:text-blue-800 font-medium"
          >
            {showAll ? 'Show Less' : `View All ${filteredNotifications.length} Notifications`}
          </button>
        </div>
      )}
    </div>
  );
};

// Demo data for testing
const DemoNotificationCenter = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'premium_reminder',
      title: 'Premium Payment Due',
      message: 'Your health insurance premium payment is due in 3 days. Please make payment to avoid policy lapse.',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      read: false
    },
    {
      id: 2,
      type: 'claim_update',
      title: 'Claim Approved',
      message: 'Your medical claim #12345 has been approved. Amount ₹15,000 will be credited to your account.',
      timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
      read: false
    },
    {
      id: 3,
      type: 'health_tip',
      title: 'Weekly Health Tip',
      message: 'Stay hydrated this winter! Drink at least 8 glasses of water daily to maintain optimal health.',
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      read: true
    },
    {
      id: 4,
      type: 'government_scheme',
      title: 'New Government Health Scheme',
      message: 'Ayushman Bharat Digital Mission now covers telemedicine consultations. Check if you are eligible.',
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
      read: true
    },
    {
      id: 5,
      type: 'policy_expiry',
      title: 'Policy Expiry Alert',
      message: 'Your term life insurance policy expires in 30 days. Renew now to avoid gaps in coverage.',
      timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
      read: false
    },
    {
      id: 6,
      type: 'seasonal_alert',
      title: 'Seasonal Health Alert',
      message: 'Flu season is approaching. Consider getting your annual flu vaccination.',
      timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 1 week ago
      read: true
    }
  ]);

  const handleMarkRead = (notificationId) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === notificationId 
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all notifications?')) {
      setNotifications([]);
    }
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Notification Center Demo</h1>
        <NotificationCenter
          notifications={notifications}
          onMarkRead={handleMarkRead}
          onClearAll={handleClearAll}
        />
      </div>
    </div>
  );
};

export default DemoNotificationCenter;