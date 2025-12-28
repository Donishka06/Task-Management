import React, { useEffect, useRef } from 'react';
import { useTask } from '../context/TaskContext';
import { BarChart3, TrendingUp, Users, Clock, Download, Calendar, PieChart, LineChart } from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  LineElement,
  PointElement,
  Tooltip,
  Legend,
  Title
} from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  LineElement,
  PointElement,
  Tooltip,
  Legend,
  Title
);

const Reports = () => {
  const { tasks } = useTask();

  // Calculate metrics
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const inProgressTasks = tasks.filter(t => t.status === 'in-progress').length;
  const notStartedTasks = tasks.filter(t => t.status === 'not-started').length;
  const overdueTasks = tasks.filter(t => new Date(t.deadline) < new Date() && t.status !== 'completed').length;
  
  const completionRate = totalTasks > 0 ? ((completedTasks / totalTasks) * 100).toFixed(1) : 0;
  const avgProgress = totalTasks > 0 ? (tasks.reduce((sum, t) => sum + t.progress, 0) / totalTasks).toFixed(1) : 0;
  
  const teamMembers = [...new Set(tasks.map(t => t.assignedTo))];
  const memberStats = teamMembers.map(member => {
    const memberTasks = tasks.filter(t => t.assignedTo === member);
    return {
      name: member,
      total: memberTasks.length,
      completed: memberTasks.filter(t => t.status === 'completed').length,
      inProgress: memberTasks.filter(t => t.status === 'in-progress').length,
      avgProgress: memberTasks.length > 0 
        ? (memberTasks.reduce((sum, t) => sum + t.progress, 0) / memberTasks.length).toFixed(1)
        : 0
    };
  });

  const priorityStats = {
    high: tasks.filter(t => t.priority === 'high').length,
    medium: tasks.filter(t => t.priority === 'medium').length,
    low: tasks.filter(t => t.priority === 'low').length
  };

  // Chart Data
  const statusData = {
    labels: ['Completed', 'In Progress', 'Not Started'],
    datasets: [{
      label: 'Task Status Distribution',
      data: [completedTasks, inProgressTasks, notStartedTasks],
      backgroundColor: [
        '#22c55e',
        '#3b82f6',
        '#eab308'
      ],
      borderColor: [
        '#16a34a',
        '#2563eb',
        '#ca8a04'
      ],
      borderWidth: 1
    }]
  };

  const priorityData = {
    labels: ['High Priority', 'Medium Priority', 'Low Priority'],
    datasets: [{
      label: 'Priority Breakdown',
      data: [priorityStats.high, priorityStats.medium, priorityStats.low],
      backgroundColor: [
        '#dc3545',
        '#ffc107',
        '#198754'
      ],
      borderColor: [
        '#b02a37',
        '#e0a800',
        '#146c43'
      ],
      borderWidth: 1
    }]
  };

  const progressData = {
    labels: teamMembers,
    datasets: [{
      label: 'Average Progress per Team Member (%)',
      data: memberStats.map(m => parseFloat(m.avgProgress)),
      backgroundColor: [
        '#667eea',
        '#f093fb',
        '#4facfe',
        '#fa709a',
        '#00f2fe',
        '#f5576c'
      ],
      borderColor: [
        '#5a67d8',
        '#e667e0',
        '#3b82f6',
        '#f45d7a',
        '#00d4e8',
        '#e74c3c'
      ],
      borderWidth: 1
    }]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Team Performance Analytics'
      }
    },
    scales: {
      y: {
        beginAtZero: true
      }
    }
  };

  const doughnutOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Task Status Distribution'
      }
    }
  };

  const lineOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Progress Over Time'
      }
    },
    scales: {
      y: {
        beginAtZero: true
      }
    }
  };

  // Generate mock time series data for progress over time
  const generateTimeSeriesData = () => {
    const dates = [];
    const progressValues = [];
    const now = new Date();
    
    for (let i = 7; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      dates.push(date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
      
      // Mock average progress for that day
      const avgProgressToday = Math.floor(Math.random() * 30) + 40; // 40-70%
      progressValues.push(avgProgressToday);
    }
    
    return {
      labels: dates,
      datasets: [{
        label: 'Average Daily Progress (%)',
        data: progressValues,
        fill: false,
        borderColor: '#667eea',
        tension: 0.1
      }]
    };
  };

  const timeSeriesData = generateTimeSeriesData();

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
          marginBottom: '3rem',
          flexWrap: 'wrap',
          gap: '1.5rem'
        }}>
          <div>
            <h1 style={{
              fontSize: '2.25rem',
              fontWeight: '700',
              color: '#2d3748',
              marginBottom: '0.5rem'
            }}>Reports & Analytics</h1>
            <p style={{
              color: '#718096',
              fontSize: '1.05rem'
            }}>Comprehensive team performance and task analysis</p>
          </div>
          <button
            style={{
              display: 'flex',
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
            onClick={() => alert('Export functionality would generate a PDF/Excel report')}
          >
            <Download size={20} />
            Export Report
          </button>
        </div>

        {/* Key Metrics */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1.5rem',
          marginBottom: '3rem'
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '16px',
            padding: '2rem',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            borderLeft: '4px solid #667eea'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              marginBottom: '1rem'
            }}>
              <div style={{
                width: '48px',
                height: '48px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <BarChart3 size={24} color="white" />
              </div>
              <div>
                <div style={{ fontSize: '2rem', fontWeight: '700', color: '#2d3748' }}>{completionRate}%</div>
                <div style={{ fontSize: '0.9rem', color: '#718096' }}>Completion Rate</div>
              </div>
            </div>
            <div style={{
              height: '6px',
              backgroundColor: '#e2e8f0',
              borderRadius: '10px',
              overflow: 'hidden'
            }}>
              <div style={{
                height: '100%',
                width: `${completionRate}%`,
                background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
                borderRadius: '10px'
              }} />
            </div>
          </div>

          <div style={{
            backgroundColor: 'white',
            borderRadius: '16px',
            padding: '2rem',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            borderLeft: '4px solid #f093fb'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem'
            }}>
              <div style={{
                width: '48px',
                height: '48px',
                background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <TrendingUp size={24} color="white" />
              </div>
              <div>
                <div style={{ fontSize: '2rem', fontWeight: '700', color: '#2d3748' }}>{avgProgress}%</div>
                <div style={{ fontSize: '0.9rem', color: '#718096' }}>Average Progress</div>
              </div>
            </div>
          </div>

          <div style={{
            backgroundColor: 'white',
            borderRadius: '16px',
            padding: '2rem',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            borderLeft: '4px solid #4facfe'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem'
            }}>
              <div style={{
                width: '48px',
                height: '48px',
                background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Users size={24} color="white" />
              </div>
              <div>
                <div style={{ fontSize: '2rem', fontWeight: '700', color: '#2d3748' }}>{teamMembers.length}</div>
                <div style={{ fontSize: '0.9rem', color: '#718096' }}>Team Members</div>
              </div>
            </div>
          </div>

          <div style={{
            backgroundColor: 'white',
            borderRadius: '16px',
            padding: '2rem',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            borderLeft: '4px solid #fa709a'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem'
            }}>
              <div style={{
                width: '48px',
                height: '48px',
                background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Clock size={24} color="white" />
              </div>
              <div>
                <div style={{ fontSize: '2rem', fontWeight: '700', color: '#2d3748' }}>{overdueTasks}</div>
                <div style={{ fontSize: '0.9rem', color: '#718096' }}>Overdue Tasks</div>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
          gap: '2rem',
          marginBottom: '3rem'
        }}>
          {/* Status Doughnut Chart */}
          <div style={{
            backgroundColor: 'white',
            borderRadius: '20px',
            padding: '2rem',
            boxShadow: '0 4px 16px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{
              fontSize: '1.5rem',
              fontWeight: '700',
              color: '#2d3748',
              marginBottom: '1.5rem'
            }}>Task Status Distribution</h3>
            <Doughnut data={statusData} options={doughnutOptions} />
          </div>

          {/* Priority Bar Chart */}
          <div style={{
            backgroundColor: 'white',
            borderRadius: '20px',
            padding: '2rem',
            boxShadow: '0 4px 16px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{
              fontSize: '1.5rem',
              fontWeight: '700',
              color: '#2d3748',
              marginBottom: '1.5rem'
            }}>Priority Breakdown</h3>
            <Bar data={priorityData} options={options} />
          </div>
        </div>



        {/* Progress Over Time */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '20px',
          padding: '2rem',
          boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
          marginBottom: '3rem'
        }}>
          <h3 style={{
            fontSize: '1.5rem',
            fontWeight: '700',
            color: '#2d3748',
            marginBottom: '1.5rem'
          }}>Progress Over Time</h3>
          <Line data={timeSeriesData} options={lineOptions} />
        </div>

        {/* Team Member Table */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '20px',
          padding: '2rem',
          boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
          marginBottom: '3rem'
        }}>
          <h3 style={{
            fontSize: '1.5rem',
            fontWeight: '700',
            color: '#2d3748',
            marginBottom: '1.5rem'
          }}>Team Member Performance</h3>
          <div style={{
            overflowX: 'auto'
          }}>
            <table style={{
              width: '100%',
              borderCollapse: 'collapse',
              fontSize: '0.95rem'
            }}>
              <thead>
                <tr style={{
                  borderBottom: '2px solid #e2e8f0'
                }}>
                  <th style={{
                    padding: '1rem',
                    textAlign: 'left',
                    fontWeight: '600',
                    color: '#2d3748'
                  }}>Member</th>
                  <th style={{
                    padding: '1rem',
                    textAlign: 'left',
                    fontWeight: '600',
                    color: '#2d3748'
                  }}>Total Tasks</th>
                  <th style={{
                    padding: '1rem',
                    textAlign: 'left',
                    fontWeight: '600',
                    color: '#2d3748'
                  }}>Completed</th>
                  <th style={{
                    padding: '1rem',
                    textAlign: 'left',
                    fontWeight: '600',
                    color: '#2d3748'
                  }}>In Progress</th>
                  <th style={{
                    padding: '1rem',
                    textAlign: 'left',
                    fontWeight: '600',
                    color: '#2d3748'
                  }}>Avg Progress</th>
                </tr>
              </thead>
              <tbody>
                {memberStats.map((member, idx) => (
                  <tr key={idx} style={{
                    borderBottom: '1px solid #e2e8f0'
                  }}>
                    <td style={{
                      padding: '1rem',
                      fontWeight: '600',
                      color: '#2d3748'
                    }}>{member.name}</td>
                    <td style={{
                      padding: '1rem',
                      color: '#4a5568'
                    }}>{member.total}</td>
                    <td style={{
                      padding: '1rem',
                      color: '#4a5568'
                    }}>{member.completed}</td>
                    <td style={{
                      padding: '1rem',
                      color: '#4a5568'
                    }}>{member.inProgress}</td>
                    <td style={{
                      padding: '1rem',
                      color: '#4a5568',
                      fontWeight: '600'
                    }}>{member.avgProgress}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Summary */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '20px',
          padding: '2rem',
          boxShadow: '0 4px 16px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{
            fontSize: '1.5rem',
            fontWeight: '700',
            color: '#2d3748',
            marginBottom: '1.5rem'
          }}>Summary</h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem'
          }}>
            <div style={{
              padding: '1.5rem',
              backgroundColor: '#f8fafc',
              borderRadius: '12px',
              border: '1px solid #e2e8f0'
            }}>
              <h4 style={{
                fontSize: '1.1rem',
                fontWeight: '600',
                color: '#2d3748',
                marginBottom: '0.5rem'
              }}>Overall Health</h4>
              <p style={{
                color: '#4a5568',
                lineHeight: '1.6'
              }}>
                {completionRate > 70 
                  ? 'Excellent! Your team is performing well with a high completion rate.' 
                  : completionRate > 50 
                  ? 'Good progress! Keep up the momentum to improve completion rates.' 
                  : 'Needs attention. Consider reviewing task assignments and deadlines.'}
              </p>
            </div>
            <div style={{
              padding: '1.5rem',
              backgroundColor: '#f8fafc',
              borderRadius: '12px',
              border: '1px solid #e2e8f0'
            }}>
              <h4 style={{
                fontSize: '1.1rem',
                fontWeight: '600',
                color: '#2d3748',
                marginBottom: '0.5rem'
              }}>Action Items</h4>
              <ul style={{
                color: '#4a5568',
                lineHeight: '1.6',
                paddingLeft: '1.5rem'
              }}>
                <li>Review {overdueTasks} overdue tasks</li>
                <li>Follow up with members on {notStartedTasks} not started tasks</li>
                <li>Prioritize {priorityStats.high} high priority tasks</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;