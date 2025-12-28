import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, ListTodo, PlusSquare, BarChart3, Menu, X, User } from 'lucide-react';

const Navigation = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Tasks', path: '/tasks', icon: ListTodo },
    { name: 'Assign Task', path: '/assign', icon: PlusSquare },
    { name: 'Reports', path: '/reports', icon: BarChart3 },
  ];

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      backgroundColor: '#1a1a2e',
      boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
      zIndex: 1000
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '0 1.5rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: '4.5rem'
      }}>
        <Link to="/" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          textDecoration: 'none',
          fontWeight: '700',
          color: '#ffffff',
          fontSize: '1.5rem',
          letterSpacing: '-0.5px'
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <ListTodo size={24} color="white" />
          </div>
          TaskFlow
        </Link>
        
        <ul style={{
          display: window.innerWidth > 768 ? 'flex' : 'none',
          gap: '0.5rem',
          listStyle: 'none',
          margin: 0,
          padding: 0,
          alignItems: 'center'
        }}>
          {navItems.map(item => {
            const IconComponent = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    textDecoration: 'none',
                    color: isActive ? '#667eea' : '#b0b0b0',
                    fontWeight: isActive ? '600' : '500',
                    padding: '0.75rem 1.25rem',
                    borderRadius: '12px',
                    transition: 'all 0.3s',
                    backgroundColor: isActive ? 'rgba(102, 126, 234, 0.15)' : 'transparent',
                    fontSize: '0.95rem'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.color = '#ffffff';
                      e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.color = '#b0b0b0';
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  <IconComponent size={18} />
                  <span>{item.name}</span>
                </Link>
              </li>
            );
          })}
          <li>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.75rem 1.25rem',
              borderRadius: '12px',
              backgroundColor: 'rgba(102, 126, 234, 0.2)',
              color: '#ffffff',
              marginLeft: '1rem'
            }}>
              <User size={18} />
              <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>Manager</span>
            </div>
          </li>
        </ul>

        <button
          onClick={() => setIsOpen(!isOpen)}
          style={{
            display: window.innerWidth > 768 ? 'none' : 'block',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: '#ffffff',
            padding: '0.5rem'
          }}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {isOpen && window.innerWidth <= 768 && (
        <ul style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
          listStyle: 'none',
          margin: 0,
          padding: '1rem 1.5rem',
          backgroundColor: '#1a1a2e',
          borderTop: '1px solid rgba(255,255,255,0.1)'
        }}>
          {navItems.map(item => {
            const IconComponent = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    textDecoration: 'none',
                    color: isActive ? '#667eea' : '#b0b0b0',
                    fontWeight: isActive ? '600' : '500',
                    padding: '0.875rem 1rem',
                    borderRadius: '10px',
                    backgroundColor: isActive ? 'rgba(102, 126, 234, 0.15)' : 'transparent'
                  }}
                >
                  <IconComponent size={20} />
                  <span>{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </nav>
  );
};

export default Navigation;