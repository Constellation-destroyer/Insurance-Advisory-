// frontend/src/components/Dashboard/Dashboard.js
import React, { useState, useEffect } from 'react';
import IncomeTracker from './IncomeTracker';
import PolicyRecommendations from './PolicyRecommendations';
import NotificationCenter from './NotificationCenter';

const Dashboard = () => {
  const [user, setUser] = useState({
    name: 'Rahul Sharma',
    monthlyIncome: 15000,
    occupation: 'Gig Worker',
    language: 'hi',
    location: 'Mumbai'
  });

  const [notifications, setNotifications] = useState([]);
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    // Fetch user data and recommendations
    fetchUserData();
    fetchRecommendations();
    setupNotifications();
  }, []);

  const fetchUserData = async () => {
    try {
      // const response = await fetch('/api/user/profile');
      // const userData = await response.json();
      // setUser(userData);
      
      // Mock data for now
      console.log('User data loaded');
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };

  const fetchRecommendations = async () => {
    try {
      // const response = await fetch(`/api/recommendations?income=${user.monthlyIncome}`);
      // const recs = await response.json();
      // setRecommendations(recs);

      // Mock recommendations
      const mockRecommendations = [
        {
          id: 1,
          name: 'Health Shield Basic',
          provider: 'HDFC Ergo',
          type: 'Health',
          premium: 150,
          coverage: 300000,
          features: ['Cashless', 'Family Coverage'],
          description: 'Perfect for your ₹15,000 monthly income'
        },
        {
          id: 2,
          name: 'Life Protect Plus',
          provider: 'LIC',
          type: 'Life',
          premium: 200,
          coverage: 500000,
          features: ['Term Life', 'Accidental Death'],
          description: 'Secure your family\'s future'
        },
        {
          id: 3,
          name: 'Two Wheeler Guard',
          provider: 'Bajaj Allianz',
          type: 'Vehicle',
          premium: 80,
          coverage: 50000,
          features: ['Own Damage', 'Third Party'],
          description: 'Ideal for delivery professionals'
        }
      ];
      setRecommendations(mockRecommendations);
    } catch (error) {
      console.error('Error fetching recommendations:', error);
    }
  };

  const setupNotifications = () => {
    // Request notification permission
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }

    // Mock notifications
    setTimeout(() => {
      addNotification('Welcome to your insurance dashboard!', 'info');
    }, 2000);

    setTimeout(() => {
      addNotification('Premium reminder: ₹150 due in 3 days', 'warning');
    }, 5000);
  };

  const addNotification = (message, type = 'info') => {
    const newNotification = {
      id: Date.now(),
      message,
      type,
      timestamp: new Date(),
      read: false
    };
    
    setNotifications(prev => [newNotification, ...prev]);
    
    // Browser notification
    if (Notification.permission === 'granted') {
      new Notification('Insurance Alert', {
        body: message,
        icon: '/insurance-icon.png'
      });
    }
  };

  const markNotificationRead = (id) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">
                Insurance Dashboard
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                Welcome, {user.name}
              </span>
              <div className="h-8 w-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
                {user.name.charAt(0)}
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Income Tracker */}
            <IncomeTracker 
              user={user} 
              onIncomeUpdate={setUser}
            />

            {/* Policy Recommendations */}
            <PolicyRecommendations 
              recommendations={recommendations}
              user={user}
              onPolicySelect={(policy) => {
                addNotification(`Great choice! ${policy.name} selected for ₹${policy.premium}/month`, 'success');
              }}
            />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Notification Center */}
            <NotificationCenter 
              notifications={notifications}
              onMarkRead={markNotificationRead}
              onClearAll={() => setNotifications([])}
            />

            {/* Quick Stats */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Quick Stats
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Monthly Income</span>
                  <span className="font-semibold">₹{user.monthlyIncome.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Recommended Budget</span>
                  <span className="font-semibold">₹{Math.floor(user.monthlyIncome * 0.03).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Active Policies</span>
                  <span className="font-semibold">0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Potential Savings</span>
                  <span className="font-semibold text-green-600">₹2,400/year</span>
                </div>
              </div>
            </div>

            {/* Language Selector */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Language / भाषा
              </h3>
              <select 
                value={user.language} 
                onChange={(e) => setUser({...user, language: e.target.value})}
                className="w-full p-2 border rounded-md"
              >
                <option value="en">English</option>
                <option value="hi">हिंदी (Hindi)</option>
                <option value="bn">বাংলা (Bengali)</option>
                <option value="te">తెలుగు (Telugu)</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;