import React, { createContext, useContext, useReducer, useState, useEffect } from 'react';

const TaskContext = createContext();

const taskReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TASK':
      return [...state, { ...action.payload, id: Date.now(), status: 'not-started', progress: 0, comments: [], createdAt: new Date().toISOString() }];
    
    case 'UPDATE_STATUS':
      return state.map(task => {
        if (task.id === action.payload.id) {
          let newProgress = task.progress;
          // Auto-update progress based on status
          if (action.payload.status === 'not-started') {
            newProgress = 0;
          } else if (action.payload.status === 'in-progress' && task.progress === 0) {
            newProgress = 25; // Start with 25% when moving to in-progress
          } else if (action.payload.status === 'completed') {
            newProgress = 100;
          }
          
          return {
            ...task,
            status: action.payload.status,
            progress: newProgress,
            lastUpdated: new Date().toISOString()
          };
        }
        return task;
      });
    
    case 'UPDATE_PROGRESS':
      return state.map(task =>
        task.id === action.payload.id
          ? {
              ...task,
              progress: action.payload.progress,
              comments: [...task.comments, { text: action.payload.comment, timestamp: new Date().toISOString(), user: action.payload.user }],
              lastUpdated: new Date().toISOString()
            }
          : task
      );
    
    case 'DELETE_TASK':
      return state.filter(task => task.id !== action.payload);
    
    default:
      return state;
  }
};

export const TaskProvider = ({ children }) => {
  const [tasks, dispatch] = useReducer(taskReducer, []);
  const [notifications, setNotifications] = useState([]);
  const [currentUser, setCurrentUser] = useState({ name: 'Manager', role: 'manager' });

  const addTask = (task) => {
    dispatch({ type: 'ADD_TASK', payload: task });
    addNotification(`New task "${task.title}" assigned to ${task.assignedTo}`, 'success');
  };

  const updateTaskStatus = (id, status) => {
    dispatch({ type: 'UPDATE_STATUS', payload: { id, status } });
    const task = tasks.find(t => t.id === id);
    addNotification(`Task "${task?.title}" status updated to ${status}`, 'info');
  };

  const updateTaskProgress = (id, progress, comment, user) => {
    dispatch({ type: 'UPDATE_PROGRESS', payload: { id, progress, comment, user } });
    const task = tasks.find(t => t.id === id);
    addNotification(`Progress updated for "${task?.title}" - ${progress}%`, 'info');
  };

  const deleteTask = (id) => {
    dispatch({ type: 'DELETE_TASK', payload: id });
    addNotification('Task deleted successfully', 'warning');
  };

  const addNotification = (message, type) => {
    const notification = { id: Date.now(), message, type };
    setNotifications(prev => [...prev, notification]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== notification.id));
    }, 5000);
  };

  return (
    <TaskContext.Provider value={{
      tasks,
      addTask,
      updateTaskStatus,
      updateTaskProgress,
      deleteTask,
      currentUser,
      setCurrentUser,
      notifications
    }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTask = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTask must be used within TaskProvider');
  }
  return context;
};