import React from 'react';
import { useTask } from '../context/TaskContext';
import { CheckCircle, Info, AlertTriangle, X } from 'lucide-react';

const Notification = () => {
  const { notifications } = useTask();

  const getIcon = (type) => {
    switch (type) {
      case 'success': return <CheckCircle size={20} />;
      case 'info': return <Info size={20} />;
      case 'warning': return <AlertTriangle size={20} />;
      default: return <Info size={20} />;
    }
  };

  const getColor = (type) => {
    switch (type) {
      case 'success': return { bg: '#d4edda', border: '#28a745', text: '#155724' };
      case 'info': return { bg: '#d1ecf1', border: '#17a2b8', text: '#0c5460' };
      case 'warning': return { bg: '#fff3cd', border: '#ffc107', text: '#856404' };
      default: return { bg: '#d1ecf1', border: '#17a2b8', text: '#0c5460' };
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: '5rem',
      right: '1.5rem',
      zIndex: 9999,
      display: 'flex',
      flexDirection: 'column',
      gap: '0.75rem',
      maxWidth: '400px'
    }}>
      {notifications.map(notification => {
        const colors = getColor(notification.type);
        return (
          <div
            key={notification.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '1rem 1.25rem',
              backgroundColor: colors.bg,
              borderLeft: `4px solid ${colors.border}`,
              borderRadius: '8px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              color: colors.text,
              animation: 'slideIn 0.3s ease-out'
            }}
          >
            {getIcon(notification.type)}
            <span style={{ flex: 1, fontSize: '0.95rem', fontWeight: '500' }}>
              {notification.message}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default Notification;