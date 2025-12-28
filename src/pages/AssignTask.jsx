import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTask } from '../context/TaskContext';
import { User, Calendar, AlertCircle, Plus, ArrowLeft, FileText, Flag } from 'lucide-react';

const AssignTask = () => {
  const navigate = useNavigate();
  
  // Safely destructure with fallback to avoid "undefined" errors
  const { addTask, teamMembers = [] } = useTask();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    assignedTo: teamMembers.length > 0 ? teamMembers[0] : '',
    deadline: '',
    priority: 'medium'
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError(''); // Clear error when user starts typing
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (!formData.title.trim()) {
      setError('Task title is required');
      return;
    }
    if (!formData.assignedTo) {
      setError('Please assign the task to a team member');
      return;
    }
    if (!formData.deadline) {
      setError('Please set a deadline');
      return;
    }

    // Create new task object
    const newTask = {
      id: Date.now(), // Replace with UUID or backend ID in production
      title: formData.title.trim(),
      description: formData.description.trim(),
      assignedTo: formData.assignedTo,
      deadline: formData.deadline,
      priority: formData.priority,
      status: 'not-started',
      progress: 0,
      progressUpdates: [],
      comments: []
    };

    addTask(newTask);
    navigate('/tasks');
  };

  return (
    <div
      style={{
        minHeight: 'calc(100vh - 4.5rem)',
        background: 'linear-gradient(180deg, #f8f9fa 0%, #e9ecef 100%)',
        padding: '2.5rem 1.5rem'
      }}
    >
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2.5rem' }}>
          <button
            onClick={() => navigate('/tasks')}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              border: '1px solid #e2e8f0',
              background: 'white',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            aria-label="Go back"
          >
            <ArrowLeft size={20} color="#4a5568" />
          </button>
          <div>
            <h1 style={{ fontSize: '2rem', fontWeight: '700', color: '#2d3748', marginBottom: '0.25rem' }}>
              Assign New Task
            </h1>
            <p style={{ color: '#718096' }}>Create and delegate work to your team members</p>
          </div>
        </div>

        {/* Form Card */}
        <div
          style={{
            backgroundColor: 'white',
            borderRadius: '20px',
            padding: '2.5rem',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
            border: '1px solid #e2e8f0'
          }}
        >
          {error && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                backgroundColor: '#fee2e2',
                color: '#dc2626',
                padding: '0.75rem 1rem',
                borderRadius: '10px',
                marginBottom: '1.5rem',
                border: '1px solid #fecaca'
              }}
            >
              <AlertCircle size={20} />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Title */}
            <div style={{ marginBottom: '1.5rem' }}>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  marginBottom: '0.5rem',
                  fontWeight: '600',
                  color: '#2d3748'
                }}
              >
                <FileText size={18} />
                Task Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. Implement user authentication"
                style={{
                  width: '100%',
                  padding: '0.875rem 1rem',
                  border: '2px solid #e2e8f0',
                  borderRadius: '12px',
                  fontSize: '1rem',
                  outline: 'none',
                  transition: 'border-color 0.2s'
                }}
                onFocus={(e) => (e.target.style.borderColor = '#667eea')}
                onBlur={(e) => (e.target.style.borderColor = '#e2e8f0')}
              />
            </div>

            {/* Description */}
            <div style={{ marginBottom: '1.5rem' }}>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  marginBottom: '0.5rem',
                  fontWeight: '600',
                  color: '#2d3748'
                }}
              >
                <FileText size={18} />
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe the task, requirements, and expectations..."
                rows="4"
                style={{
                  width: '100%',
                  padding: '0.875rem 1rem',
                  border: '2px solid #e2e8f0',
                  borderRadius: '12px',
                  fontSize: '1rem',
                  outline: 'none',
                  resize: 'vertical',
                  transition: 'border-color 0.2s'
                }}
                onFocus={(e) => (e.target.style.borderColor = '#667eea')}
                onBlur={(e) => (e.target.style.borderColor = '#e2e8f0')}
              />
            </div>

            {/* Assigned To */}
            <div style={{ marginBottom: '1.5rem' }}>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  marginBottom: '0.5rem',
                  fontWeight: '600',
                  color: '#2d3748'
                }}
              >
                <User size={18} />
                Assign To *
              </label>
              <select
                name="assignedTo"
                value={formData.assignedTo}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '0.875rem 1rem',
                  border: '2px solid #e2e8f0',
                  borderRadius: '12px',
                  fontSize: '1rem',
                  outline: 'none',
                  backgroundColor: 'white',
                  cursor: 'pointer',
                  transition: 'border-color 0.2s'
                }}
                onFocus={(e) => (e.target.style.borderColor = '#667eea')}
                onBlur={(e) => (e.target.style.borderColor = '#e2e8f0')}
              >
                {teamMembers.length > 0 ? (
                  teamMembers.map((member) => (
                    <option key={member} value={member}>
                      {member}
                    </option>
                  ))
                ) : (
                  <>
                    <option value="Team member 1">Team member 1</option>
                    <option value="Team member 2">Team member 2</option>
                    <option value="Team member 3">Team member 3</option>
                    <option value="Team member 4">Team member 4</option>
                    <option value="Team member 5">Team member 5</option>
                    <option value="Team member 6">Team member 6</option>
                    <option value="Team member 7">Team member 7</option>
                    <option value="Team member 8">Team member 8</option>
                    <option value="Team member 9">Team member 9</option>
                    <option value="Team member 10">Team member 10</option>
                  </>
                )}
              </select>
            </div>

            {/* Deadline */}
            <div style={{ marginBottom: '1.5rem' }}>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  marginBottom: '0.5rem',
                  fontWeight: '600',
                  color: '#2d3748'
                }}
              >
                <Calendar size={18} />
                Deadline *
              </label>
              <input
                type="date"
                name="deadline"
                value={formData.deadline}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '0.875rem 1rem',
                  border: '2px solid #e2e8f0',
                  borderRadius: '12px',
                  fontSize: '1rem',
                  outline: 'none',
                  cursor: 'pointer',
                  transition: 'border-color 0.2s'
                }}
                onFocus={(e) => (e.target.style.borderColor = '#667eea')}
                onBlur={(e) => (e.target.style.borderColor = '#e2e8f0')}
              />
            </div>

            {/* Priority */}
            <div style={{ marginBottom: '2rem' }}>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  marginBottom: '0.75rem',
                  fontWeight: '600',
                  color: '#2d3748'
                }}
              >
                <Flag size={18} />
                Priority *
              </label>
              <div style={{ display: 'flex', gap: '1rem' }}>
                {['low', 'medium', 'high'].map((level) => (
                  <label
                    key={level}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      cursor: 'pointer',
                      padding: '0.5rem 1rem',
                      borderRadius: '10px',
                      border: formData.priority === level ? '2px solid #667eea' : '2px solid #e2e8f0',
                      backgroundColor: formData.priority === level ? '#f0f4ff' : 'white',
                      transition: 'all 0.2s'
                    }}
                  >
                    <input
                      type="radio"
                      name="priority"
                      value={level}
                      checked={formData.priority === level}
                      onChange={handleChange}
                      style={{ display: 'none' }}
                    />
                    <span
                      style={{
                        fontWeight: '600',
                        color:
                          level === 'high'
                            ? '#dc3545'
                            : level === 'medium'
                            ? '#daa520'
                            : '#198754'
                      }}
                    >
                      {level.charAt(0).toUpperCase() + level.slice(1)}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Buttons */}
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
              <button
                type="button"
                onClick={() => navigate('/tasks')}
                style={{
                  padding: '0.875rem 2rem',
                  borderRadius: '12px',
                  border: '2px solid #e2e8f0',
                  backgroundColor: 'white',
                  color: '#4a5568',
                  fontWeight: '600',
                  fontSize: '1rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                style={{
                  padding: '0.875rem 2.5rem',
                  borderRadius: '12px',
                  border: 'none',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  fontWeight: '600',
                  fontSize: '1rem',
                  cursor: 'pointer',
                  boxShadow: '0 6px 16px rgba(102, 126, 234, 0.4)',
                  transition: 'transform 0.2s, box-shadow 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 8px 20px rgba(102, 126, 234, 0.6)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 6px 16px rgba(102, 126, 234, 0.4)';
                }}
              >
                <Plus size={18} style={{ display: 'inline', marginRight: '0.5rem', verticalAlign: 'middle' }} />
                Assign Task
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AssignTask;