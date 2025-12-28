import React from 'react';
import { Link } from 'react-router-dom';
import { useTask } from '../context/TaskContext';
import { Calendar, User, AlertCircle, CheckCircle, Clock } from 'lucide-react';

const TaskList = () => {
  const { tasks } = useTask();

  const getStatusBadge = (status) => {
    switch (status) {
      case 'completed':
        return (
          <span style={{
            backgroundColor: '#e6f7ed',
            color: '#16a34a',
            padding: '0.25rem 0.75rem',
            borderRadius: '20px',
            fontSize: '0.85rem',
            fontWeight: '600'
          }}>
            <CheckCircle size={14} style={{ marginRight: '0.25rem', verticalAlign: 'middle' }} />
            Completed
          </span>
        );
      case 'in-progress':
        return (
          <span style={{
            backgroundColor: '#e0f2fe',
            color: '#0ea5e9',
            padding: '0.25rem 0.75rem',
            borderRadius: '20px',
            fontSize: '0.85rem',
            fontWeight: '600'
          }}>
            <Clock size={14} style={{ marginRight: '0.25rem', verticalAlign: 'middle' }} />
            In Progress
          </span>
        );
      default:
        return (
          <span style={{
            backgroundColor: '#fef3c7',
            color: '#f59e0b',
            padding: '0.25rem 0.75rem',
            borderRadius: '20px',
            fontSize: '0.85rem',
            fontWeight: '600'
          }}>
            <AlertCircle size={14} style={{ marginRight: '0.25rem', verticalAlign: 'middle' }} />
            Pending
          </span>
        );
    }
  };

  const getDaysLeft = (deadline) => {
    const today = new Date();
    const dueDate = new Date(deadline);
    const diffTime = dueDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div style={{
      minHeight: 'calc(100vh - 4.5rem)',
      background: 'linear-gradient(180deg, #f8f9fa 0%, #e9ecef 100%)',
      padding: '2.5rem 1.5rem'
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '2rem',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <h1 style={{
            fontSize: '2.25rem',
            fontWeight: '700',
            color: '#2d3748'
          }}>All Tasks</h1>
          <Link
            to="/assign"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.875rem 1.75rem',
              borderRadius: '12px',
              border: 'none',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              fontWeight: '600',
              fontSize: '1rem',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
              transition: 'transform 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            + Assign New Task
          </Link>
        </div>

        {/* Task Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.5rem'
        }}>
          {tasks.map(task => (
            <Link
              key={task.id}
              to={`/task/${task.id}`}
              style={{
                textDecoration: 'none',
                color: 'inherit',
                display: 'block'
              }}
            >
              <div style={{
                backgroundColor: 'white',
                borderRadius: '16px',
                padding: '1.5rem',
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                border: '1px solid #e2e8f0',
                transition: 'transform 0.2s, box-shadow 0.2s',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.05)';
              }}
              >
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: '1rem'
                }}>
                  <h3 style={{
                    fontSize: '1.25rem',
                    fontWeight: '600',
                    color: '#2d3748',
                    marginBottom: '0.5rem'
                  }}>{task.title}</h3>
                  <div style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: task.priority === 'high' ? '#dc3545' : task.priority === 'medium' ? '#ffc107' : '#198754'
                  }} />
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  marginBottom: '1rem',
                  fontSize: '0.9rem',
                  color: '#718096'
                }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <User size={16} />
                    {task.assignedTo}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Calendar size={16} />
                    {getDaysLeft(task.deadline)} days left
                  </span>
                </div>

                {/* Progress Bar */}
                <div style={{
                  marginBottom: '1rem'
                }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '0.5rem'
                  }}>
                    <span style={{
                      fontSize: '0.85rem',
                      color: '#718096',
                      fontWeight: '600'
                    }}>Progress</span>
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
                      borderRadius: '10px'
                    }} />
                  </div>
                </div>

                {/* Status Badge */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  {getStatusBadge(task.status)}
                  <div style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    backgroundColor: task.priority === 'high' ? '#dc3545' : task.priority === 'medium' ? '#ffc107' : '#198754',
                    opacity: 0.8
                  }} />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {tasks.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '4rem',
            color: '#718096'
          }}>
            <AlertCircle size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
            <h3>No tasks found</h3>
            <p>Start by assigning a new task to your team.</p>
            <Link
              to="/assign"
              style={{
                display: 'inline-block',
                marginTop: '1rem',
                padding: '0.75rem 1.5rem',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                fontWeight: '600',
                textDecoration: 'none'
              }}
            >
              Assign Your First Task
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskList;