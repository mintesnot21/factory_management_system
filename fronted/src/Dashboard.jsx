// Dashboard.jsx
import React, { useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Package,
  Users,
  Clock,
  AlertTriangle,
  Activity,
  DollarSign,
  Settings,
  Play,
  Pause,
  CheckCircle,
  XCircle,
  FileText,
  Calendar,
  ArrowUp,
  ArrowDown,
  MoreVertical,
  Download,
  RefreshCw,
  Filter
} from 'lucide-react';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const [timeRange, setTimeRange] = useState('today');
  const [refreshing, setRefreshing] = useState(false);
  const [selectedLine, setSelectedLine] = useState('all');

  // Sample KPIs data
  const kpiData = [
    {
      id: 1,
      title: 'Total Production',
      value: '45,892',
      unit: 'units',
      change: '+12.5%',
      trend: 'up',
      icon: <Package size={24} />,
      color: '#667eea'
    },
    {
      id: 2,
      title: 'Active Workers',
      value: '128',
      unit: 'employees',
      change: '+8',
      trend: 'up',
      icon: <Users size={24} />,
      color: '#48bb78'
    },
    {
      id: 3,
      title: 'Machine Efficiency',
      value: '94.2',
      unit: '%',
      change: '-2.1%',
      trend: 'down',
      icon: <Activity size={24} />,
      color: '#f6ad55'
    },
    {
      id: 4,
      title: 'Revenue (MTD)',
      value: '$2.4M',
      unit: 'USD',
      change: '+18.3%',
      trend: 'up',
      icon: <DollarSign size={24} />,
      color: '#9f7aea'
    }
  ];

  // Sample production lines data
  const productionLines = [
    {
      id: 1,
      name: 'Assembly Line A',
      status: 'running',
      progress: 78,
      currentProduct: 'Product X',
      operator: 'John Smith',
      output: 1250,
      target: 1600,
      efficiency: 92
    },
    {
      id: 2,
      name: 'Assembly Line B',
      status: 'running',
      progress: 45,
      currentProduct: 'Product Y',
      operator: 'Sarah Johnson',
      output: 890,
      target: 1600,
      efficiency: 88
    },
    {
      id: 3,
      name: 'Packaging Line',
      status: 'idle',
      progress: 0,
      currentProduct: 'N/A',
      operator: 'Mike Wilson',
      output: 0,
      target: 1200,
      efficiency: 0
    },
    {
      id: 4,
      name: 'Quality Control',
      status: 'maintenance',
      progress: 60,
      currentProduct: 'Product Z',
      operator: 'Emily Brown',
      output: 450,
      target: 800,
      efficiency: 75
    }
  ];

  // Sample production data for charts
  const productionData = [
    { time: '00:00', line1: 120, line2: 90, line3: 80 },
    { time: '04:00', line1: 135, line2: 95, line3: 85 },
    { time: '08:00', line1: 160, line2: 110, line3: 95 },
    { time: '12:00', line1: 155, line2: 115, line3: 100 },
    { time: '16:00', line1: 170, line2: 120, line3: 90 },
    { time: '20:00', line1: 145, line2: 100, line3: 85 }
  ];

  // Sample work orders
  const workOrders = [
    {
      id: 'WO-001',
      product: 'Product X',
      quantity: 500,
      deadline: '2024-02-25',
      status: 'in-progress',
      priority: 'high',
      assignedTo: 'Line A'
    },
    {
      id: 'WO-002',
      product: 'Product Y',
      quantity: 300,
      deadline: '2024-02-26',
      status: 'pending',
      priority: 'medium',
      assignedTo: 'Line B'
    },
    {
      id: 'WO-003',
      product: 'Product Z',
      quantity: 750,
      deadline: '2024-02-24',
      status: 'completed',
      priority: 'high',
      assignedTo: 'Line C'
    },
    {
      id: 'WO-004',
      product: 'Product X',
      quantity: 200,
      deadline: '2024-02-27',
      status: 'in-progress',
      priority: 'low',
      assignedTo: 'Line A'
    }
  ];

  // Sample inventory alerts
  const inventoryAlerts = [
    {
      id: 1,
      material: 'Raw Material A',
      current: 150,
      threshold: 200,
      unit: 'kg',
      status: 'low'
    },
    {
      id: 2,
      material: 'Raw Material B',
      current: 450,
      threshold: 500,
      unit: 'units',
      status: 'warning'
    },
    {
      id: 3,
      material: 'Packaging Material',
      current: 1200,
      threshold: 1000,
      unit: 'boxes',
      status: 'normal'
    }
  ];

  // Sample recent activities
  const recentActivities = [
    {
      id: 1,
      action: 'Production started',
      line: 'Assembly Line A',
      user: 'John Smith',
      time: '2 minutes ago',
      type: 'success'
    },
    {
      id: 2,
      action: 'Quality check passed',
      line: 'Assembly Line B',
      user: 'Sarah Johnson',
      time: '15 minutes ago',
      type: 'success'
    },
    {
      id: 3,
      action: 'Maintenance alert',
      line: 'Packaging Line',
      user: 'System',
      time: '1 hour ago',
      type: 'warning'
    },
    {
      id: 4,
      action: 'Target achieved',
      line: 'Assembly Line A',
      user: 'John Smith',
      time: '2 hours ago',
      type: 'info'
    }
  ];

  // Simulate refresh
  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  // Get status color
  const getStatusColor = (status) => {
    switch(status) {
      case 'running': return '#48bb78';
      case 'idle': return '#f6ad55';
      case 'maintenance': return '#f56565';
      case 'in-progress': return '#4299e1';
      case 'completed': return '#48bb78';
      case 'pending': return '#f6ad55';
      default: return '#a0aec0';
    }
  };

  // Get priority badge
  const getPriorityBadge = (priority) => {
    switch(priority) {
      case 'high':
        return <span className="priority-badge high">High</span>;
      case 'medium':
        return <span className="priority-badge medium">Medium</span>;
      case 'low':
        return <span className="priority-badge low">Low</span>;
      default:
        return null;
    }
  };

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div className="header-left">
          <h1 className="page-title">Factory Dashboard</h1>
          <div className="date-badge">
            <Calendar size={16} />
            <span>{new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}</span>
          </div>
        </div>
        
        <div className="header-right">
          <div className="time-range-selector">
            <button 
              className={timeRange === 'today' ? 'active' : ''}
              onClick={() => setTimeRange('today')}
            >
              Today
            </button>
            <button 
              className={timeRange === 'week' ? 'active' : ''}
              onClick={() => setTimeRange('week')}
            >
              This Week
            </button>
            <button 
              className={timeRange === 'month' ? 'active' : ''}
              onClick={() => setTimeRange('month')}
            >
              This Month
            </button>
          </div>
          
          <button 
            className="refresh-btn"
            onClick={handleRefresh}
            disabled={refreshing}
          >
            <RefreshCw size={18} className={refreshing ? 'spinning' : ''} />
            <span>Refresh</span>
          </button>
          
          <button className="export-btn">
            <Download size={18} />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="kpi-grid">
        {kpiData.map((kpi) => (
          <div key={kpi.id} className="kpi-card">
            <div className="kpi-icon" style={{ backgroundColor: `${kpi.color}20`, color: kpi.color }}>
              {kpi.icon}
            </div>
            <div className="kpi-content">
              <h3 className="kpi-title">{kpi.title}</h3>
              <div className="kpi-value-container">
                <span className="kpi-value">{kpi.value}</span>
                <span className="kpi-unit">{kpi.unit}</span>
              </div>
              <div className={`kpi-change ${kpi.trend}`}>
                {kpi.trend === 'up' ? <ArrowUp size={16} /> : <ArrowDown size={16} />}
                <span>{kpi.change} vs last period</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Production Lines Status */}
      <div className="section-header">
        <h2 className="section-title">Production Lines Status</h2>
        <div className="section-actions">
          <select 
            className="line-filter"
            value={selectedLine}
            onChange={(e) => setSelectedLine(e.target.value)}
          >
            <option value="all">All Lines</option>
            <option value="line1">Assembly Line A</option>
            <option value="line2">Assembly Line B</option>
            <option value="line3">Packaging Line</option>
          </select>
          <button className="more-btn">
            <MoreVertical size={18} />
          </button>
        </div>
      </div>

      <div className="production-lines-grid">
        {productionLines.map((line) => (
          <div key={line.id} className="production-line-card">
            <div className="line-header">
              <div className="line-title">
                <h3>{line.name}</h3>
                <span 
                  className="status-badge"
                  style={{ backgroundColor: getStatusColor(line.status) }}
                >
                  {line.status}
                </span>
              </div>
              <button className="line-action">
                {line.status === 'running' ? <Pause size={18} /> : <Play size={18} />}
              </button>
            </div>
            
            <div className="line-details">
              <div className="detail-item">
                <span className="detail-label">Current Product</span>
                <span className="detail-value">{line.currentProduct}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Operator</span>
                <span className="detail-value">{line.operator}</span>
              </div>
            </div>
            
            <div className="progress-section">
              <div className="progress-header">
                <span className="progress-label">Progress</span>
                <span className="progress-value">{line.progress}%</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill"
                  style={{ width: `${line.progress}%` }}
                ></div>
              </div>
            </div>
            
            <div className="line-stats">
              <div className="stat">
                <span className="stat-label">Output</span>
                <span className="stat-value">{line.output}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Target</span>
                <span className="stat-value">{line.target}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Efficiency</span>
                <span className={`stat-value ${line.efficiency >= 90 ? 'good' : line.efficiency >= 75 ? 'warning' : 'poor'}`}>
                  {line.efficiency}%
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="charts-section">
        <div className="chart-card">
          <div className="chart-header">
            <h3>Production Overview</h3>
            <div className="chart-legend">
              <span className="legend-item">
                <span className="legend-color" style={{ background: '#667eea' }}></span>
                Line A
              </span>
              <span className="legend-item">
                <span className="legend-color" style={{ background: '#48bb78' }}></span>
                Line B
              </span>
              <span className="legend-item">
                <span className="legend-color" style={{ background: '#f6ad55' }}></span>
                Line C
              </span>
            </div>
          </div>
          
          <div className="chart-container">
            {productionData.map((data, index) => (
              <div key={index} className="chart-bar-group">
                <div className="bar-container">
                  <div 
                    className="bar bar-1"
                    style={{ height: `${(data.line1 / 200) * 100}%` }}
                  ></div>
                  <div 
                    className="bar bar-2"
                    style={{ height: `${(data.line2 / 200) * 100}%` }}
                  ></div>
                  <div 
                    className="bar bar-3"
                    style={{ height: `${(data.line3 / 200) * 100}%` }}
                  ></div>
                </div>
                <span className="chart-label">{data.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-card">
          <h3>Efficiency Metrics</h3>
          <div className="metrics-grid">
            <div className="metric-item">
              <div className="metric-circle" style={{ '--percent': 92 }}>
                <svg viewBox="0 0 36 36">
                  <path
                    d="M18 2.0845
                      a 15.9155 15.9155 0 0 1 0 31.831
                      a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="#48bb78"
                    strokeWidth="3"
                    strokeDasharray="92, 100"
                  />
                </svg>
                <span className="circle-value">92%</span>
              </div>
              <span className="metric-label">Line A</span>
            </div>
            
            <div className="metric-item">
              <div className="metric-circle" style={{ '--percent': 88 }}>
                <svg viewBox="0 0 36 36">
                  <path
                    d="M18 2.0845
                      a 15.9155 15.9155 0 0 1 0 31.831
                      a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="#f6ad55"
                    strokeWidth="3"
                    strokeDasharray="88, 100"
                  />
                </svg>
                <span className="circle-value">88%</span>
              </div>
              <span className="metric-label">Line B</span>
            </div>
            
            <div className="metric-item">
              <div className="metric-circle" style={{ '--percent': 75 }}>
                <svg viewBox="0 0 36 36">
                  <path
                    d="M18 2.0845
                      a 15.9155 15.9155 0 0 1 0 31.831
                      a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="#f56565"
                    strokeWidth="3"
                    strokeDasharray="75, 100"
                  />
                </svg>
                <span className="circle-value">75%</span>
              </div>
              <span className="metric-label">Line C</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tables Section */}
      <div className="tables-section">
        {/* Work Orders Table */}
        <div className="table-card">
          <div className="table-header">
            <h3>Active Work Orders</h3>
            <button className="view-all-btn">
              <FileText size={16} />
              <span>View All</span>
            </button>
          </div>
          
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Product</th>
                  <th>Quantity</th>
                  <th>Deadline</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Assigned To</th>
                </tr>
              </thead>
              <tbody>
                {workOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="order-id">{order.id}</td>
                    <td>{order.product}</td>
                    <td>{order.quantity}</td>
                    <td>
                      <span className={`deadline ${new Date(order.deadline) < new Date() ? 'overdue' : ''}`}>
                        {order.deadline}
                      </span>
                    </td>
                    <td>{getPriorityBadge(order.priority)}</td>
                    <td>
                      <span 
                        className="status-indicator"
                        style={{ backgroundColor: getStatusColor(order.status) }}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td>{order.assignedTo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Inventory Alerts */}
        <div className="table-card">
          <div className="table-header">
            <h3>Inventory Status</h3>
            <button className="filter-btn">
              <Filter size={16} />
              <span>Filter</span>
            </button>
          </div>
          
          <div className="inventory-list">
            {inventoryAlerts.map((item) => (
              <div key={item.id} className="inventory-item">
                <div className="inventory-info">
                  <h4>{item.material}</h4>
                  <div className="inventory-stats">
                    <span className="current-stock">{item.current} {item.unit}</span>
                    <span className="threshold">Threshold: {item.threshold} {item.unit}</span>
                  </div>
                </div>
                <div className="inventory-progress">
                  <div className="progress-track">
                    <div 
                      className={`progress-fill status-${item.status}`}
                      style={{ width: `${(item.current / item.threshold) * 100}%` }}
                    ></div>
                  </div>
                  <span className={`status-badge ${item.status}`}>
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="table-card">
          <div className="table-header">
            <h3>Recent Activity</h3>
            <button className="refresh-small-btn">
              <RefreshCw size={14} />
            </button>
          </div>
          
          <div className="activity-feed">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="activity-item">
                <div className={`activity-icon ${activity.type}`}>
                  {activity.type === 'success' && <CheckCircle size={16} />}
                  {activity.type === 'warning' && <AlertTriangle size={16} />}
                  {activity.type === 'info' && <Activity size={16} />}
                </div>
                <div className="activity-content">
                  <p className="activity-text">
                    <strong>{activity.action}</strong> on {activity.line}
                  </p>
                  <div className="activity-meta">
                    <span className="activity-user">{activity.user}</span>
                    <span className="activity-time">{activity.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;