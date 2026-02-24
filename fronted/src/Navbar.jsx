// Navbar.jsx
import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  Bell, 
  User, 
  Settings, 
  LogOut, 
  ChevronDown,
  Factory,
  Package,
  Users,
  BarChart3,
  ClipboardList,
  AlertTriangle
} from 'lucide-react';
import '../styles/navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when window is resized to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768 && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isOpen]);

  const navItems = [
    { name: 'Dashboard', icon: <BarChart3 size={20} />, href: '/dashboard' },
    { name: 'Production', icon: <Factory size={20} />, href: '/production' },
    { name: 'Inventory', icon: <Package size={20} />, href: '/inventory' },
    { name: 'Work Orders', icon: <ClipboardList size={20} />, href: '/work-orders' },
    { name: 'Workers', icon: <Users size={20} />, href: '/workers' },
    { name: 'Alerts', icon: <AlertTriangle size={20} />, href: '/alerts', badge: 3 },
  ];

  const notifications = [
    { id: 1, message: 'Production line A maintenance due', time: '5 min ago', type: 'warning' },
    { id: 2, message: 'Low inventory: Raw Material X', time: '1 hour ago', type: 'error' },
    { id: 3, message: 'Daily production report ready', time: '2 hours ago', type: 'info' },
  ];

  return (
    <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Logo and Brand */}
        <div className="navbar-logo">
          <div className="logo-icon">
            <Factory size={32} />
          </div>
          <span className="logo-text">Factory<span className="logo-highlight">Pro</span></span>
        </div>

        {/* Desktop Navigation */}
        <div className="nav-menu-desktop">
          {navItems.map((item) => (
            <a key={item.name} href={item.href} className="nav-link">
              <span className="nav-icon">{item.icon}</span>
              {item.name}
              {item.badge && <span className="nav-badge">{item.badge}</span>}
            </a>
          ))}
        </div>

        {/* Right Section - Notifications & User */}
        <div className="nav-right">
          {/* Notifications */}
          <div className="notification-wrapper">
            <button 
              className="notification-btn"
              onClick={() => setShowNotifications(!showNotifications)}
            >
              <Bell size={20} />
              <span className="notification-dot"></span>
            </button>
            
            {showNotifications && (
              <div className="notification-dropdown">
                <div className="notification-header">
                  <h3>Notifications</h3>
                  <span className="notification-count">3 new</span>
                </div>
                <div className="notification-list">
                  {notifications.map((notif) => (
                    <div key={notif.id} className={`notification-item ${notif.type}`}>
                      <div className="notification-content">
                        <p>{notif.message}</p>
                        <span className="notification-time">{notif.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="notification-footer">
                  <button className="view-all-btn">View All</button>
                </div>
              </div>
            )}
          </div>

          {/* User Menu */}
          <div className="user-menu-wrapper">
            <button 
              className="user-menu-btn"
              onClick={() => setShowUserMenu(!showUserMenu)}
            >
              <div className="user-avatar">
                <User size={20} />
              </div>
              <div className="user-info">
                <span className="user-name">John Smith</span>
                <span className="user-role">Production Manager</span>
              </div>
              <ChevronDown size={16} className={`chevron ${showUserMenu ? 'chevron-up' : ''}`} />
            </button>

            {showUserMenu && (
              <div className="user-dropdown">
                <a href="/profile" className="dropdown-item">
                  <User size={18} />
                  <span>Profile</span>
                </a>
                <a href="/settings" className="dropdown-item">
                  <Settings size={18} />
                  <span>Settings</span>
                </a>
                <div className="dropdown-divider"></div>
                <a href="/logout" className="dropdown-item logout">
                  <LogOut size={18} />
                  <span>Logout</span>
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Navigation */}
        <div className={`mobile-menu ${isOpen ? 'active' : ''}`}>
          {navItems.map((item) => (
            <a key={item.name} href={item.href} className="mobile-nav-link">
              <span className="mobile-nav-icon">{item.icon}</span>
              {item.name}
              {item.badge && <span className="mobile-nav-badge">{item.badge}</span>}
            </a>
          ))}
          
          {/* Mobile User Info */}
          <div className="mobile-user-info">
            <div className="mobile-user-details">
              <User size={20} />
              <div>
                <div className="mobile-user-name">John Smith</div>
                <div className="mobile-user-role">Production Manager</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Overlay for mobile menu */}
      {isOpen && <div className="overlay" onClick={() => setIsOpen(false)}></div>}
    </nav>
  );
};

export default Navbar;