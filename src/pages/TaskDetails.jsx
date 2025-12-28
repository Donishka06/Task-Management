import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useTask } from '../context/TaskContext';
import { TrendingUp, User, Calendar, AlertCircle, MessageSquare, ArrowLeft, CheckCircle, Clock } from 'lucide-react';

const TaskDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks, updateTaskStatus, currentUser } = useTask();
  const task = tasks.find(t => t.id === parseInt(id));

  const [showUpdateForm, setShowUpdateForm] = useState(false);

  if (!task) {
    return (
      <div style={{
        minHeight: 'calc(100vh - 4.5rem)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{ textAlign: 'center' }}>
          <AlertCircle size={64} color="#cbd5e0" />
          <h2>Task not found</h2>
          <Link to="/tasks">Back to tasks</Link>
        </div>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return '#16a34a';
      case 'in-progress':
        return '#0ea5e9';
      default:
        return '#f59e0b';
    }
  };

  const getDaysLeft = (deadline) => {
    const today = new Date();
    const dueDate = new Date(deadline);
    const diffTime = dueDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const handleStatusChange = (newStatus) => {
    updateTaskStatus(task.id, newStatus, currentUser.name);
  };

  const handleUpdateClick = () => {
    navigate(`/update-progress/${task.id}`);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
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
        {/* Back Button */}
        <Link
          to="/tasks"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: '#4a5568',
            textDecoration: 'none',
            fontWeight: '600',
            marginBottom: '2rem',
            fontSize: '0.95rem'
          }}
        >
          <ArrowLeft size={18} />
          Back to Tasks
        </Link>

        {/* Task Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: '2rem',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div>
            <h1 style={{
              fontSize: '2.25rem',
              fontWeight: '700',
              color: '#2d3748',
              marginBottom: '0.5rem'
            }}>{task.title}</h1>
            <p style={{
              fontSize: '1.05rem',
              color: '#718096'
            }}>Assigned to {task.assignedTo} • Due {formatDate(task.deadline)}</p>
          </div>

          <div style={{
            display: 'flex',
            gap: '1rem'
          }}>
            <button
              onClick={() => handleStatusChange('not-started')}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                border: '1px solid #e2e8f0',
                backgroundColor: 'white',
                color: '#4a5568',
                fontWeight: '600',
                fontSize: '0.9rem',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              Not Started
            </button>
            <button
              onClick={() => handleStatusChange('in-progress')}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                border: '1px solid #e2e8f0',
                backgroundColor: 'white',
                color: '#4a5568',
                fontWeight: '600',
                fontSize: '0.9rem',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              In Progress
            </button>
            <button
              onClick={() => handleStatusChange('completed')}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                border: 'none',
                background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
                color: 'white',
                fontWeight: '600',
                fontSize: '0.9rem',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              Mark as Completed
            </button>
          </div>
        </div>

        {/* Task Details Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          marginBottom: '2rem'
        }}>
          {/* Left Column */}
          <div style={{
            backgroundColor: 'white',
            borderRadius: '16px',
            padding: '2rem',
            boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
          }}>
            <h2 style={{
              fontSize: '1.5rem',
              fontWeight: '700',
              color: '#2d3748',
              marginBottom: '1rem'
            }}>Task Details</h2>

            <div style={{
              marginBottom: '1.5rem'
            }}>
              <h3 style={{
                fontSize: '1rem',
                fontWeight: '600',
                color: '#2d3748',
                marginBottom: '0.5rem'
              }}>Description</h3>
              <p style={{
                color: '#4a5568',
                lineHeight: '1.6'
              }}>{task.description || 'No description provided.'}</p>
            </div>

            <div style={{
              marginBottom: '1.5rem'
            }}>
              <h3 style={{
                fontSize: '1rem',
                fontWeight: '600',
                color: '#2d3748',
                marginBottom: '0.5rem'
              }}>Assigned To</h3>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem'
              }}>
                <User size={20} color="#718096" />
                <span style={{
                  color: '#4a5568',
                  fontWeight: '600'
                }}>{task.assignedTo}</span>
              </div>
            </div>

            <div style={{
              marginBottom: '1.5rem'
            }}>
              <h3 style={{
                fontSize: '1rem',
                fontWeight: '600',
                color: '#2d3748',
                marginBottom: '0.5rem'
              }}>Due Date</h3>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem'
              }}>
                <Calendar size={20} color="#718096" />
                <span style={{
                  color: '#4a5568',
                  fontWeight: '600'
                }}>{formatDate(task.deadline)}</span>
              </div>
            </div>

            <div style={{
              marginBottom: '1.5rem'
            }}>
              <h3 style={{
                fontSize: '1rem',
                fontWeight: '600',
                color: '#2d3748',
                marginBottom: '0.5rem'
              }}>Priority</h3>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem'
              }}>
                <div style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  backgroundColor: task.priority === 'high' ? '#dc3545' : task.priority === 'medium' ? '#ffc107' : '#198754'
                }} />
                <span style={{
                  color: '#4a5568',
                  fontWeight: '600'
                }}>{task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}</span>
              </div>
            </div>

            <div style={{
              marginBottom: '1.5rem'
            }}>
              <h3 style={{
                fontSize: '1rem',
                fontWeight: '600',
                color: '#2d3748',
                marginBottom: '0.5rem'
              }}>Status</h3>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem'
              }}>
                <div style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  backgroundColor: getStatusColor(task.status)
                }} />
                <span style={{
                  color: getStatusColor(task.status),
                  fontWeight: '600'
                }}>{task.status.replace('-', ' ').charAt(0).toUpperCase() + task.status.replace('-', ' ').slice(1)}</span>
              </div>
            </div>

            <div style={{
              marginBottom: '1.5rem'
            }}>
              <h3 style={{
                fontSize: '1rem',
                fontWeight: '600',
                color: '#2d3748',
                marginBottom: '0.5rem'
              }}>Progress</h3>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '0.5rem'
              }}>
                <span style={{
                  fontSize: '0.9rem',
                  color: '#718096',
                  fontWeight: '600'
                }}>Progress</span>
                <span style={{
                  fontSize: '1.1rem',
                  fontWeight: '700',
                  color: '#2d3748'
                }}>{task.progress}%</span>
              </div>
              <div style={{
                height: '8px',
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

            {/* Days Left */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '1rem',
              backgroundColor: getDaysLeft(task.deadline) < 0 ? '#fee2e2' : getDaysLeft(task.deadline) <= 3 ? '#fef3c7' : '#f0fdf4',
              borderRadius: '10px',
              border: `1px solid ${getDaysLeft(task.deadline) < 0 ? '#f87171' : getDaysLeft(task.deadline) <= 3 ? '#f59e0b' : '#10b981'}`
            }}>
              <Calendar size={20} color={getDaysLeft(task.deadline) < 0 ? '#dc2626' : getDaysLeft(task.deadline) <= 3 ? '#f59e0b' : '#16a34a'} />
              <span style={{
                color: getDaysLeft(task.deadline) < 0 ? '#dc2626' : getDaysLeft(task.deadline) <= 3 ? '#f59e0b' : '#16a34a',
                fontWeight: '600'
              }}>
                {getDaysLeft(task.deadline) < 0 
                  ? `${Math.abs(getDaysLeft(task.deadline))} day(s) overdue` 
                  : `${getDaysLeft(task.deadline)} day(s) left`}
              </span>
            </div>
          </div>

          {/* Right Column */}
          <div style={{
            backgroundColor: 'white',
            borderRadius: '16px',
            padding: '2rem',
            boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1rem'
            }}>
              <h2 style={{
                fontSize: '1.5rem',
                fontWeight: '700',
                color: '#2d3748'
              }}>Progress Updates</h2>
              <button
                onClick={handleUpdateClick}
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '8px',
                  border: 'none',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  fontWeight: '600',
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                Update Progress
              </button>
            </div>

            {showUpdateForm ? (
              <div style={{
                padding: '1.5rem',
                backgroundColor: '#f8fafc',
                borderRadius: '12px',
                border: '1px solid #e2e8f0',
                marginBottom: '1rem'
              }}>
                <p style={{
                  color: '#4a5568',
                  marginBottom: '1rem'
                }}>Update your progress on this task:</p>
                <Link
                  to={`/update-progress/${task.id}`}
                  style={{
                    display: 'inline-block',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    fontWeight: '600',
                    textDecoration: 'none',
                    transition: 'transform 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  Go to Update Form
                </Link>
              </div>
            ) : (
              <div style={{
                maxHeight: '300px',
                overflowY: 'auto',
                padding: '0.5rem 0'
              }}>
                {task.progressUpdates && task.progressUpdates.length > 0 ? (
                  task.progressUpdates.map((update, index) => (
                    <div key={index} style={{
                      padding: '1rem',
                      backgroundColor: '#f8fafc',
                      borderRadius: '10px',
                      marginBottom: '1rem',
                      border: '1px solid #e2e8f0'
                    }}>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        marginBottom: '0.5rem'
                      }}>
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem'
                        }}>
                          <MessageSquare size={16} color="#718096" />
                          <span style={{
                            fontSize: '0.9rem',
                            fontWeight: '600',
                            color: '#2d3748'
                          }}>Updated by {update.updatedBy}</span>
                        </div>
                        <span style={{
                          fontSize: '0.8rem',
                          color: '#718096'
                        }}>{new Date(update.date).toLocaleString()}</span>
                      </div>
                      <p style={{
                        color: '#4a5568',
                        lineHeight: '1.6',
                        marginBottom: '0.5rem'
                      }}>{update.comment}</p>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        fontSize: '0.9rem',
                        color: '#718096'
                      }}>
                        <TrendingUp size={16} />
                        Progress: {update.progress}%
                      </div>
                    </div>
                  ))
                ) : (
                  <div style={{
                    textAlign: 'center',
                    padding: '2rem',
                    color: '#718096'
                  }}>
                    <MessageSquare size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                    <p>No progress updates yet.</p>
                    <button
                      onClick={handleUpdateClick}
                      style={{
                        marginTop: '1rem',
                        padding: '0.5rem 1rem',
                        borderRadius: '8px',
                        border: 'none',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        color: 'white',
                        fontWeight: '600',
                        fontSize: '0.9rem',
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                      }}
                    >
                      Add First Update
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Comments Section */}
            <div style={{
              marginTop: '2rem'
            }}>
              <h3 style={{
                fontSize: '1.25rem',
                fontWeight: '700',
                color: '#2d3748',
                marginBottom: '1rem'
              }}>Comments</h3>
              {task.comments && task.comments.length > 0 ? (
                task.comments.map((comment, index) => (
                  <div key={index} style={{
                    padding: '1rem',
                    backgroundColor: '#f8fafc',
                    borderRadius: '10px',
                    marginBottom: '1rem',
                    border: '1px solid #e2e8f0'
                  }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: '0.5rem'
                    }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                      }}>
                        <User size={16} color="#718096" />
                        <span style={{
                          fontSize: '0.9rem',
                          fontWeight: '600',
                          color: '#2d3748'
                        }}>{comment.author}</span>
                      </div>
                      <span style={{
                        fontSize: '0.8rem',
                        color: '#718096'
                      }}>{new Date(comment.date).toLocaleString()}</span>
                    </div>
                    <p style={{
                      color: '#4a5568',
                      lineHeight: '1.6'
                    }}>{comment.text}</p>
                  </div>
                ))
              ) : (
                <div style={{
                  textAlign: 'center',
                  padding: '2rem',
                  color: '#718096'
                }}>
                  <MessageSquare size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                  <p>No comments yet.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskDetails;