import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { TaskProvider } from './context/TaskContext';
import Navigation from './components/Navigation';
import Notification from './components/Notification';

import TaskList from './pages/TaskList';
import TaskDetails from './pages/TaskDetails';
import AssignTask from './pages/AssignTask';
import UpdateProgress from './pages/UpdateProgress';
import Reports from './pages/Reports';

function App() {
  return (
    <TaskProvider>
      <Router>
        <div style={{
          fontFamily: '"Inter", "Segoe UI", Roboto, sans-serif',
          margin: 0,
          padding: 0,
          minHeight: '100vh',
          backgroundColor: '#f8f9fa'
        }}>
          <Navigation />
          <Notification />
          <Routes>
            <Route path="/tasks" element={<TaskList />} />
            <Route path="/task/:id" element={<TaskDetails />} />
            <Route path="/assign" element={<AssignTask />} />
            <Route path="/update/:id" element={<UpdateProgress />} />
            <Route path="/reports" element={<Reports />} />
          </Routes>
        </div>
      </Router>
    </TaskProvider>
  );
}

export default App;
