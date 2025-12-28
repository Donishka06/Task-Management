import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, User, TrendingUp, Calendar } from 'lucide-react';

const TaskCard = ({ task }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'not-started': return { bg: '#fff3cd', text: '#856404', border: '#ffc107' };
      case 'in-progress': return { bg: '#d1ecf1', text: '#0c5460', border: '#17a2b8' };
      case 'completed': return { bg: '#d4edda', text: '#155724', border: '#28a745' };
      default: return { bg: '#f8f9fa', text: '#6c757d', border: '#dee2e6' };
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#dc3545';
      
      case 'medium': return '#ffc107';
      case 'low': return '#28a745';
      default: return '#6c757d';
    }
  };

  const statusColors = getStatusColor(task.status);
  const daysUntilDue = Math.ceil((new Date(task.deadline) - new Date()) / (1000 * 60 * 60 * 24));

  return (
    <Link
      to={`/task/${task.id}`}
      style={{
        textDecoration: 'none',
        display: 'block'
      }}
    >
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '1.5rem',
        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        transition: 'all 0.3s',
        border: '1px solid #e9ecef',
        cursor: 'pointer'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.12)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
      }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: '1rem'
        }}>
          <div style={{ flex: 1 }}>
            <h3 style={{
              margin: '0 0 0.5rem 0',
              fontSize: '1.1rem',
              fontWeight: '600',
              color: '#2d3748',
              lineHeight: '1.4'
            }}>{task.title}</h3>
            <p style={{
              margin: 0,
              fontSize: '0.875rem',
              color: '#718096',
              lineHeight: '1.5',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}>{task.description}</p>
          </div>
          <span style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            backgroundColor: getPriorityColor(task.priority),
            marginLeft: '1rem',
            flexShrink: 0,
            marginTop: '0.5rem'
          }} />
        </div>

        {/* Progress Bar */}
        <div style={{ marginBottom: '1rem' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '0.5rem'
          }}>
            <span style={{
              fontSize: '0.8rem',
              color: '#718096',
              fontWeight: '500',
              display: 'flex',
              alignItems: 'center',
              gap: '0.375rem'
            }}>
              <TrendingUp size={14} />
              Progress
            </span>
            <span style={{
              fontSize: '0.85rem',
              fontWeight: '600',
              color: '#2d3748'
            }}>{task.progress}%</span>
          </div>
          <div style={{
            height: '6px',
            backgroundColor: '#e2e8f0',
            borderRadius: '10px',
            overflow: 'hidden'
          }}>
            <div style={{
              height: '100%',
              width: `${task.progress}%`,
              background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
              borderRadius: '10px',
              transition: 'width 0.3s ease'
            }} />
          </div>
        </div>

        {/* Footer Info */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.75rem'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '0.85rem',
            color: '#718096'
          }}>
            <User size={16} />
            <span>{task.assignedTo}</span>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '0.85rem',
            color: daysUntilDue < 3 ? '#dc3545' : '#718096',
            fontWeight: daysUntilDue < 3 ? '600' : '400'
          }}>
            <Calendar size={16} />
            <span>{daysUntilDue} days left</span>
          </div>

          <span style={{
            padding: '0.35rem 0.875rem',
            borderRadius: '20px',
            fontSize: '0.75rem',
            fontWeight: '600',
            backgroundColor: statusColors.bg,
            color: statusColors.text,
            border: `1px solid ${statusColors.border}`,
            textTransform: 'capitalize'
          }}>
            {task.status.replace('-', ' ')}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default TaskCard;