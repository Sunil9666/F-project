import axios from "axios";
// import { useEffect, useState } from "react";

import React, { useState, useEffect } from 'react';
import './App.css';

const defaultConfig = {
  dashboard_title: "Employee Management Dashboard",
  welcome_message: "Welcome back, Admin!",
  background_color: "#f8fafc",
  surface_color: "#ffffff",
  text_color: "#1e293b",
  primary_action_color: "#3b82f6",
  secondary_action_color: "#64748b",
  font_family: "system-ui",
  font_size: 16
};

const Sidebar = ({ config, currentView, onViewChange, user }) => {
  const baseSize = config.font_size;
  const fontStack = `${config.font_family}, system-ui, -apple-system, sans-serif`;

  const menuItems = [
    { id: 'dashboard', icon: '📊', label: 'Dashboard', section: 'main' },
    { id: 'employees', icon: '👥', label: 'Employees', section: 'main' },
    { id: 'departments', icon: '🏢', label: 'Departments', section: 'main' },
    { id: 'reports', icon: '📈', label: 'Reports', section: 'main' },
    { id: 'attendance', icon: '📅', label: 'Attendance', section: 'management' },
    { id: 'payroll', icon: '💰', label: 'Payroll', section: 'management' },
    { id: 'settings', icon: '⚙️', label: 'Settings', section: 'management' }
  ];

  const mainMenu = menuItems.filter(item => item.section === 'main');
  const managementMenu = menuItems.filter(item => item.section === 'management');

  return (
    <aside style={{
      width: '280px',
      backgroundColor: config.surface_color,
      borderRight: '1px solid #e2e8f0',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: fontStack
    }}>
      <div style={{ marginBottom: '32px' }}>
        <h2 style={{
          fontSize: `${baseSize * 1.125}px`,
          fontWeight: 700,
          color: config.primary_action_color,
          margin: 0,
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <span style={{ fontSize: `${baseSize * 2}px` }}>👨‍💼</span>
          <span>Employee Dashboard</span>
        </h2>
      </div>

      <nav style={{ flex: 1 }}>
        <div style={{ marginBottom: '24px' }}>
          <p style={{
            fontSize: `${baseSize * 0.75}px`,
            fontWeight: 600,
            color: config.secondary_action_color,
            margin: '0 0 12px 0',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>Main Menu</p>
          
          {mainMenu.map(item => (
            <div
              key={item.id}
              className={`nav-item ${currentView === item.id ? 'active' : ''}`}
              onClick={() => onViewChange(item.id)}
              style={{
                padding: '12px 16px',
                borderRadius: '8px',
                marginBottom: '4px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                fontSize: `${baseSize}px`,
                color: currentView === item.id ? config.primary_action_color : config.secondary_action_color,
                backgroundColor: currentView === item.id ? config.background_color : 'transparent',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              <span style={{ fontSize: `${baseSize * 1.25}px` }}>{item.icon}</span>
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        <div style={{ marginBottom: '24px' }}>
          <p style={{
            fontSize: `${baseSize * 0.75}px`,
            fontWeight: 600,
            color: config.secondary_action_color,
            margin: '0 0 12px 0',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>Management</p>
          
          {managementMenu.map(item => (
            <div
              key={item.id}
              className={`nav-item ${currentView === item.id ? 'active' : ''}`}
              onClick={() => onViewChange(item.id)}
              style={{
                padding: '12px 16px',
                borderRadius: '8px',
                marginBottom: '4px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                fontSize: `${baseSize}px`,
                color: currentView === item.id ? config.primary_action_color : config.secondary_action_color,
                backgroundColor: currentView === item.id ? config.background_color : 'transparent',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              <span style={{ fontSize: `${baseSize * 1.25}px` }}>{item.icon}</span>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </nav>

      <div style={{
        padding: '16px',
        backgroundColor: config.background_color,
        borderRadius: '8px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          background: `linear-gradient(135deg, ${config.primary_action_color}, ${config.secondary_action_color})`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: 600,
          fontSize: `${baseSize}px`
        }}>{(user && user.name) ? user.name.charAt(0).toUpperCase() : 'A'}</div>
        <div style={{ flex: 1 }}>
          <p style={{
            fontSize: `${baseSize * 0.875}px`,
            fontWeight: 600,
            color: config.text_color,
            margin: 0
          }}>{(user && user.name) ? user.name : 'Admin User'}</p>
          <p style={{
            fontSize: `${baseSize * 0.75}px`,
            color: config.secondary_action_color,
            margin: 0
          }}>{(user && user.email) ? user.email : 'admin@company.com'}</p>
        </div>
      </div>
    </aside>
  );
};

const StatCard = ({ title, value, icon, valueColor, config }) => {
  const baseSize = config.font_size;
  
  return (
    <div className="stat-card" style={{
      backgroundColor: config.surface_color,
      padding: '24px',
      borderRadius: '12px',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '16px'
      }}>
        <h3 style={{
          fontSize: `${baseSize * 0.875}px`,
          fontWeight: 600,
          color: config.secondary_action_color,
          margin: 0,
          textTransform: 'uppercase',
          letterSpacing: '0.05em'
        }}>{title}</h3>
        <span style={{ fontSize: `${baseSize * 1.5}px` }}>{icon}</span>
      </div>
      <p style={{
        fontSize: `${baseSize * 2.25}px`,
        fontWeight: 700,
        color: valueColor || config.text_color,
        margin: 0
      }}>{value}</p>
    </div>
  );
};

const EmployeeModal = ({ employee, onClose, config }) => {
  const baseSize = config.font_size;
  
  if (!employee) return null;

  return (
    <div
      onClick={(e) => e.target === e.currentTarget && onClose()}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '20px'
      }}
    >
      <div style={{
        backgroundColor: config.surface_color,
        borderRadius: '12px',
        padding: '32px',
        maxWidth: '500px',
        width: '100%',
        boxShadow: '0 20px 25px rgba(0, 0, 0, 0.15)'
      }}>
        <h2 style={{
          fontSize: `${baseSize * 1.5}px`,
          fontWeight: 700,
          color: config.text_color,
          margin: '0 0 24px 0'
        }}>Employee Details</h2>
        
        <div style={{ marginBottom: '16px' }}>
          <label style={{
            fontSize: `${baseSize * 0.875}px`,
            fontWeight: 600,
            color: config.secondary_action_color,
            display: 'block',
            marginBottom: '4px'
          }}>Name</label>
          <p style={{
            fontSize: `${baseSize}px`,
            color: config.text_color,
            margin: 0
          }}>{employee.name}</p>
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label style={{
            fontSize: `${baseSize * 0.875}px`,
            fontWeight: 600,
            color: config.secondary_action_color,
            display: 'block',
            marginBottom: '4px'
          }}>Role</label>
          <p style={{
            fontSize: `${baseSize}px`,
            color: config.text_color,
            margin: 0
          }}>{employee.role}</p>
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label style={{
            fontSize: `${baseSize * 0.875}px`,
            fontWeight: 600,
            color: config.secondary_action_color,
            display: 'block',
            marginBottom: '4px'
          }}>Department</label>
          <p style={{
            fontSize: `${baseSize}px`,
            color: config.text_color,
            margin: 0
          }}>{employee.department}</p>
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label style={{
            fontSize: `${baseSize * 0.875}px`,
            fontWeight: 600,
            color: config.secondary_action_color,
            display: 'block',
            marginBottom: '4px'
          }}>Email</label>
          <p style={{
            fontSize: `${baseSize}px`,
            color: config.text_color,
            margin: 0
          }}>{employee.email}</p>
        </div>

        <div style={{ marginBottom: '24px' }}>
          <label style={{
            fontSize: `${baseSize * 0.875}px`,
            fontWeight: 600,
            color: config.secondary_action_color,
            display: 'block',
            marginBottom: '4px'
          }}>Join Date</label>
          <p style={{
            fontSize: `${baseSize}px`,
            color: config.text_color,
            margin: 0
          }}>
            {new Date(employee.joinDate).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </p>
        </div>

        <button
          onClick={onClose}
          style={{
            backgroundColor: config.secondary_action_color,
            color: 'white',
            padding: '12px 24px',
            borderRadius: '6px',
            border: 'none',
            fontSize: `${baseSize}px`,
            fontWeight: 500,
            cursor: 'pointer',
            width: '100%',
            transition: 'opacity 0.2s'
          }}
          onMouseOver={(e) => e.target.style.opacity = '0.9'}
          onMouseOut={(e) => e.target.style.opacity = '1'}
        >Close</button>
      </div>
    </div>
  );
};

const DashboardView = ({ config, employees, onViewEmployee }) => {
  const baseSize = config.font_size;
  const stats = {
    totalEmployees: employees.length,
    activeEmployees: employees.filter(e => e.status === "Active").length,
    onLeave: employees.filter(e => e.status === "On Leave").length,
    remoteWorkers: employees.filter(e => e.status === "Remote").length
  };

  return (
    <>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '24px',
        marginBottom: '32px'
      }}>
        <StatCard
          title="Total Employees"
          value={stats.totalEmployees}
          icon="👥"
          config={config}
        />
        <StatCard
          title="Active"
          value={stats.activeEmployees}
          icon="✅"
          valueColor="#10b981"
          config={config}
        />
        <StatCard
          title="On Leave"
          value={stats.onLeave}
          icon="🏖️"
          valueColor="#f59e0b"
          config={config}
        />
        <StatCard
          title="Remote"
          value={stats.remoteWorkers}
          icon="🏠"
          valueColor={config.primary_action_color}
          config={config}
        />
      </div>

      <div style={{
        backgroundColor: config.surface_color,
        borderRadius: '12px',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        overflow: 'hidden'
      }}>
        <div style={{
          padding: '24px',
          borderBottom: '1px solid #e2e8f0'
        }}>
          <h2 style={{
            fontSize: `${baseSize * 1.5}px`,
            fontWeight: 700,
            color: config.text_color,
            margin: '0 0 8px 0'
          }}>Employee Directory</h2>
          <p style={{
            fontSize: `${baseSize}px`,
            color: config.secondary_action_color,
            margin: 0
          }}>Manage and view all employee information</p>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: config.background_color }}>
                <th style={{
                  padding: '16px 24px',
                  textAlign: 'left',
                  fontSize: `${baseSize * 0.875}px`,
                  fontWeight: 600,
                  color: config.text_color,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>Name</th>
                <th style={{
                  padding: '16px 24px',
                  textAlign: 'left',
                  fontSize: `${baseSize * 0.875}px`,
                  fontWeight: 600,
                  color: config.text_color,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>Role</th>
                <th style={{
                  padding: '16px 24px',
                  textAlign: 'left',
                  fontSize: `${baseSize * 0.875}px`,
                  fontWeight: 600,
                  color: config.text_color,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>Department</th>
                <th style={{
                  padding: '16px 24px',
                  textAlign: 'left',
                  fontSize: `${baseSize * 0.875}px`,
                  fontWeight: 600,
                  color: config.text_color,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>Email</th>
                <th style={{
                  padding: '16px 24px',
                  textAlign: 'left',
                  fontSize: `${baseSize * 0.875}px`,
                  fontWeight: 600,
                  color: config.text_color,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>Status</th>
                <th style={{
                  padding: '16px 24px',
                  textAlign: 'left',
                  fontSize: `${baseSize * 0.875}px`,
                  fontWeight: 600,
                  color: config.text_color,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map(emp => (
                <tr
                  key={emp.id}
                  className="employee-row"
                  style={{ borderTop: '1px solid #e2e8f0' }}
                >
                  <td style={{
                    padding: '16px 24px',
                    fontSize: `${baseSize}px`,
                    fontWeight: 500,
                    color: config.text_color
                  }}>{emp.name}</td>
                  <td style={{
                    padding: '16px 24px',
                    fontSize: `${baseSize}px`,
                    color: config.secondary_action_color
                  }}>{emp.role}</td>
                  <td style={{
                    padding: '16px 24px',
                    fontSize: `${baseSize}px`,
                    color: config.secondary_action_color
                  }}>{emp.department}</td>
                  <td style={{
                    padding: '16px 24px',
                    fontSize: `${baseSize}px`,
                    color: config.secondary_action_color
                  }}>{emp.email}</td>
                  <td style={{ padding: '16px 24px' }}>
                    <span className={`badge badge-${emp.status.toLowerCase().replace(' ', '')}`}>
                      {emp.status}
                    </span>
                  </td>
                  <td style={{ padding: '16px 24px' }}>
                    <button
                      onClick={() => onViewEmployee(emp)}
                      style={{
                        backgroundColor: config.primary_action_color,
                        color: 'white',
                        padding: '8px 16px',
                        borderRadius: '6px',
                        border: 'none',
                        fontSize: `${baseSize * 0.875}px`,
                        fontWeight: 500,
                        cursor: 'pointer',
                        transition: 'opacity 0.2s'
                      }}
                      onMouseOver={(e) => e.target.style.opacity = '0.9'}
                      onMouseOut={(e) => e.target.style.opacity = '1'}
                    >View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

const EmployeesView = ({ config, employees, onViewEmployee, onMarkLeave, onMarkRemote, onRemoveEmployee }) => {
  const baseSize = config.font_size;
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredEmployees = statusFilter === 'all' 
    ? employees 
    : employees.filter(emp => emp.status.toLowerCase().replace(' ', '') === statusFilter.toLowerCase().replace(' ', ''));

  const getStatusStats = () => {
    return {
      all: employees.length,
      active: employees.filter(e => e.status === 'Active').length,
      onleave: employees.filter(e => e.status === 'On Leave').length,
      remote: employees.filter(e => e.status === 'Remote').length
    };
  };

  const stats = getStatusStats();

  return (
    <div style={{
      backgroundColor: config.surface_color,
      borderRadius: '12px',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
      padding: '24px'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h2 style={{
          fontSize: `${baseSize * 1.5}px`,
          fontWeight: 700,
          color: config.text_color,
          margin: 0
        }}>Employees</h2>

        <div style={{ display: 'flex', gap: '8px' }}>
          {[
            { key: 'all', label: `All (${stats.all})` },
            { key: 'active', label: `Active (${stats.active})` },
            { key: 'onleave', label: `On Leave (${stats.onleave})` },
            { key: 'remote', label: `Remote (${stats.remote})` }
          ].map(btn => (
            <button
              key={btn.key}
              onClick={() => setStatusFilter(btn.key)}
              style={{
                padding: '8px 12px',
                borderRadius: '8px',
                border: '1px solid #e6edf5',
                backgroundColor: statusFilter === btn.key ? config.primary_action_color : '#f8fafc',
                color: statusFilter === btn.key ? 'white' : config.secondary_action_color,
                cursor: 'pointer',
                fontWeight: 600
              }}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '20px'
      }}>
        {filteredEmployees.map(emp => (
          <div
            key={emp.id}
            style={{
              backgroundColor: config.background_color,
              padding: '20px',
              borderRadius: '8px',
              border: '1px solid #e2e8f0'
            }}
          >
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '12px'
            }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                background: `linear-gradient(135deg, ${config.primary_action_color}, ${config.secondary_action_color})`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: 600,
                fontSize: `${baseSize * 1.125}px`
              }}>
                {emp.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h3 style={{
                  fontSize: `${baseSize * 1.125}px`,
                  fontWeight: 600,
                  color: config.text_color,
                  margin: 0
                }}>{emp.name}</h3>
                <p style={{
                  fontSize: `${baseSize * 0.875}px`,
                  color: config.secondary_action_color,
                  margin: 0
                }}>{emp.role}</p>
              </div>
            </div>
            
            <div style={{ marginBottom: '8px' }}>
              <p style={{
                fontSize: `${baseSize * 0.875}px`,
                color: config.secondary_action_color,
                margin: 0
              }}>📧 {emp.email}</p>
            </div>
            
            <div style={{ marginBottom: '12px' }}>
              <span className={`badge badge-${emp.status.toLowerCase().replace(' ', '')}`}>
                {emp.status}
              </span>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button
                onClick={() => onViewEmployee(emp)}
                style={{
                  backgroundColor: config.primary_action_color,
                  color: 'white',
                  padding: '8px 16px',
                  borderRadius: '6px',
                  border: 'none',
                  fontSize: `${baseSize * 0.875}px`,
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'opacity 0.2s'
                }}
                onMouseOver={(e) => e.target.style.opacity = '0.9'}
                onMouseOut={(e) => e.target.style.opacity = '1'}
              >View Details</button>
              
              {emp.status !== 'On Leave' && (
                <button
                  onClick={() => onMarkLeave(emp.id)}
                  style={{
                    backgroundColor: '#f59e0b',
                    color: 'white',
                    padding: '8px 16px',
                    borderRadius: '6px',
                    border: 'none',
                    fontSize: `${baseSize * 0.875}px`,
                    fontWeight: 500,
                    cursor: 'pointer',
                    transition: 'opacity 0.2s'
                  }}
                  onMouseOver={(e) => e.target.style.opacity = '0.9'}
                  onMouseOut={(e) => e.target.style.opacity = '1'}
                >Mark On Leave</button>
              )}
              
              {emp.status !== 'Remote' && (
                <button
                  onClick={() => onMarkRemote(emp.id)}
                  style={{
                    backgroundColor: '#3b82f6',
                    color: 'white',
                    padding: '8px 16px',
                    borderRadius: '6px',
                    border: 'none',
                    fontSize: `${baseSize * 0.875}px`,
                    fontWeight: 500,
                    cursor: 'pointer',
                    transition: 'opacity 0.2s'
                  }}
                  onMouseOver={(e) => e.target.style.opacity = '0.9'}
                  onMouseOut={(e) => e.target.style.opacity = '1'}
                >Mark Remote</button>
              )}
              
              <button
                onClick={() => {
                  if (window.confirm(`Are you sure you want to remove ${emp.name}?`)) {
                    onRemoveEmployee(emp.id);
                  }
                }}
                style={{
                  backgroundColor: '#ef4444',
                  color: 'white',
                  padding: '8px 16px',
                  borderRadius: '6px',
                  border: 'none',
                  fontSize: `${baseSize * 0.875}px`,
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'opacity 0.2s'
                }}
                onMouseOver={(e) => e.target.style.opacity = '0.9'}
                onMouseOut={(e) => e.target.style.opacity = '1'}
              >Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const DepartmentsView = ({ config, employees }) => {
  const baseSize = config.font_size;
  const departments = [...new Set(employees.map(e => e.department))];

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
      gap: '24px'
    }}>
      {departments.map(dept => {
        const deptEmployees = employees.filter(e => e.department === dept);
        return (
          <div
            key={dept}
            className="stat-card"
            style={{
              backgroundColor: config.surface_color,
              padding: '24px',
              borderRadius: '12px',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
            }}
          >
            <h3 style={{
              fontSize: `${baseSize * 1.25}px`,
              fontWeight: 700,
              color: config.text_color,
              margin: '0 0 12px 0'
            }}>{dept}</h3>
            <p style={{
              fontSize: `${baseSize * 2}px`,
              fontWeight: 700,
              color: config.primary_action_color,
              margin: '0 0 16px 0'
            }}>{deptEmployees.length} employees</p>
            <div style={{ marginBottom: '8px' }}>
              {deptEmployees.slice(0, 3).map(emp => (
                <p
                  key={emp.id}
                  style={{
                    fontSize: `${baseSize * 0.875}px`,
                    color: config.secondary_action_color,
                    margin: '0 0 4px 0'
                  }}
                >• {emp.name}</p>
              ))}
              {deptEmployees.length > 3 && (
                <p style={{
                  fontSize: `${baseSize * 0.875}px`,
                  color: config.secondary_action_color,
                  margin: 0
                }}>+ {deptEmployees.length - 3} more</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const ReportsView = ({ config, employees, payrollRecords, attendanceRecords }) => {
  const baseSize = config.font_size;

  // Calculate statistics by department
  const deptStats = {};
  employees.forEach(emp => {
    if (!deptStats[emp.department]) {
      deptStats[emp.department] = { total: 0, active: 0, onLeave: 0, remote: 0, totalSalary: 0 };
    }
    deptStats[emp.department].total += 1;
    if (emp.status === 'Active') deptStats[emp.department].active += 1;
    if (emp.status === 'On Leave') deptStats[emp.department].onLeave += 1;
    if (emp.status === 'Remote') deptStats[emp.department].remote += 1;
  });

  // Calculate payroll statistics
  const payrollByDept = {};
  payrollRecords.forEach(pr => {
    const emp = employees.find(e => e.id === pr.employeeId);
    if (emp) {
      if (!payrollByDept[emp.department]) {
        payrollByDept[emp.department] = { total: 0, count: 0 };
      }
      payrollByDept[emp.department].total += parseFloat(pr.baseSalary) || 0;
      payrollByDept[emp.department].count += 1;
    }
  });

  // Calculate attendance statistics
  const attStats = {};
  attendanceRecords.forEach(ar => {
    if (!attStats[ar.status]) {
      attStats[ar.status] = 0;
    }
    attStats[ar.status] += 1;
  });

  return (
    <div style={{ display: 'grid', gap: '24px' }}>
      {/* Overview Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
        <div style={{
          backgroundColor: config.surface_color,
          borderRadius: '12px',
          padding: '24px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          borderLeft: `4px solid ${config.primary_action_color}`
        }}>
          <p style={{ margin: '0 0 8px 0', fontSize: `${baseSize * 0.875}px`, color: config.secondary_action_color }}>Total Employees</p>
          <h3 style={{ margin: 0, fontSize: `${baseSize * 2}px`, fontWeight: 700, color: config.text_color }}>{employees.length}</h3>
        </div>
        <div style={{
          backgroundColor: config.surface_color,
          borderRadius: '12px',
          padding: '24px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          borderLeft: `4px solid #10b981`
        }}>
          <p style={{ margin: '0 0 8px 0', fontSize: `${baseSize * 0.875}px`, color: config.secondary_action_color }}>Active</p>
          <h3 style={{ margin: 0, fontSize: `${baseSize * 2}px`, fontWeight: 700, color: config.text_color }}>{employees.filter(e => e.status === 'Active').length}</h3>
        </div>
        <div style={{
          backgroundColor: config.surface_color,
          borderRadius: '12px',
          padding: '24px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          borderLeft: `4px solid #f59e0b`
        }}>
          <p style={{ margin: '0 0 8px 0', fontSize: `${baseSize * 0.875}px`, color: config.secondary_action_color }}>On Leave</p>
          <h3 style={{ margin: 0, fontSize: `${baseSize * 2}px`, fontWeight: 700, color: config.text_color }}>{employees.filter(e => e.status === 'On Leave').length}</h3>
        </div>
        <div style={{
          backgroundColor: config.surface_color,
          borderRadius: '12px',
          padding: '24px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          borderLeft: `4px solid #3b82f6`
        }}>
          <p style={{ margin: '0 0 8px 0', fontSize: `${baseSize * 0.875}px`, color: config.secondary_action_color }}>Remote</p>
          <h3 style={{ margin: 0, fontSize: `${baseSize * 2}px`, fontWeight: 700, color: config.text_color }}>{employees.filter(e => e.status === 'Remote').length}</h3>
        </div>
      </div>

      {/* Department Report */}
      <div style={{
        backgroundColor: config.surface_color,
        borderRadius: '12px',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        padding: '24px'
      }}>
        <h3 style={{ fontSize: `${baseSize * 1.25}px`, fontWeight: 700, color: config.text_color, margin: '0 0 16px 0' }}>Department Report</h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: config.background_color }}>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: 600, color: config.text_color, borderBottom: '2px solid #e2e8f0' }}>Department</th>
                <th style={{ padding: '12px', textAlign: 'center', fontWeight: 600, color: config.text_color, borderBottom: '2px solid #e2e8f0' }}>Total</th>
                <th style={{ padding: '12px', textAlign: 'center', fontWeight: 600, color: config.text_color, borderBottom: '2px solid #e2e8f0' }}>Active</th>
                <th style={{ padding: '12px', textAlign: 'center', fontWeight: 600, color: config.text_color, borderBottom: '2px solid #e2e8f0' }}>On Leave</th>
                <th style={{ padding: '12px', textAlign: 'center', fontWeight: 600, color: config.text_color, borderBottom: '2px solid #e2e8f0' }}>Remote</th>
                <th style={{ padding: '12px', textAlign: 'right', fontWeight: 600, color: config.text_color, borderBottom: '2px solid #e2e8f0' }}>Avg Salary</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(deptStats).map(([dept, stats], idx) => {
                const avgSalary = payrollByDept[dept] ? (payrollByDept[dept].total / payrollByDept[dept].count).toFixed(0) : 'N/A';
                return (
                  <tr key={idx} style={{ borderBottom: '1px solid #e2e8f0', backgroundColor: idx % 2 === 0 ? config.background_color : 'transparent' }}>
                    <td style={{ padding: '12px', color: config.text_color, fontWeight: 500 }}>{dept}</td>
                    <td style={{ padding: '12px', textAlign: 'center', color: config.text_color }}>{stats.total}</td>
                    <td style={{ padding: '12px', textAlign: 'center', color: '#10b981', fontWeight: 500 }}>{stats.active}</td>
                    <td style={{ padding: '12px', textAlign: 'center', color: '#f59e0b', fontWeight: 500 }}>{stats.onLeave}</td>
                    <td style={{ padding: '12px', textAlign: 'center', color: '#3b82f6', fontWeight: 500 }}>{stats.remote}</td>
                    <td style={{ padding: '12px', textAlign: 'right', color: config.text_color, fontWeight: 500 }}>₹{typeof avgSalary === 'number' ? avgSalary.toLocaleString() : avgSalary}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Attendance Summary */}
      <div style={{
        backgroundColor: config.surface_color,
        borderRadius: '12px',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        padding: '24px'
      }}>
        <h3 style={{ fontSize: `${baseSize * 1.25}px`, fontWeight: 700, color: config.text_color, margin: '0 0 16px 0' }}>Attendance Summary</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '16px' }}>
          {[
            { label: 'Present', color: '#10b981', key: 'Present' },
            { label: 'Absent', color: '#ef4444', key: 'Absent' },
            { label: 'Late', color: '#f59e0b', key: 'Late' },
            { label: 'Leave', color: '#8b5cf6', key: 'Leave' }
          ].map((item, idx) => (
            <div key={idx} style={{
              backgroundColor: config.background_color,
              borderRadius: '8px',
              padding: '16px',
              textAlign: 'center',
              borderLeft: `4px solid ${item.color}`
            }}>
              <p style={{ margin: '0 0 8px 0', fontSize: `${baseSize * 0.875}px`, color: config.secondary_action_color }}>{item.label}</p>
              <h4 style={{ margin: 0, fontSize: `${baseSize * 1.5}px`, fontWeight: 700, color: item.color }}>{attStats[item.key] || 0}</h4>
            </div>
          ))}
        </div>
      </div>

      {/* Payroll Summary */}
      {payrollRecords.length > 0 && (
        <div style={{
          backgroundColor: config.surface_color,
          borderRadius: '12px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          padding: '24px'
        }}>
          <h3 style={{ fontSize: `${baseSize * 1.25}px`, fontWeight: 700, color: config.text_color, margin: '0 0 16px 0' }}>Payroll Summary</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
            <div style={{ padding: '12px', backgroundColor: config.background_color, borderRadius: '8px' }}>
              <p style={{ margin: '0 0 8px 0', fontSize: `${baseSize * 0.875}px`, color: config.secondary_action_color }}>Total Payroll Records</p>
              <h4 style={{ margin: 0, fontSize: `${baseSize * 1.75}px`, fontWeight: 700, color: config.text_color }}>{payrollRecords.length}</h4>
            </div>
            <div style={{ padding: '12px', backgroundColor: config.background_color, borderRadius: '8px' }}>
              <p style={{ margin: '0 0 8px 0', fontSize: `${baseSize * 0.875}px`, color: config.secondary_action_color }}>Total Salary Expense</p>
              <h4 style={{ margin: 0, fontSize: `${baseSize * 1.75}px`, fontWeight: 700, color: config.text_color }}>₹{payrollRecords.reduce((sum, pr) => sum + (parseFloat(pr.baseSalary) || 0), 0).toLocaleString('en-IN', { maximumFractionDigits: 0 })}</h4>
            </div>
            <div style={{ padding: '12px', backgroundColor: config.background_color, borderRadius: '8px' }}>
              <p style={{ margin: '0 0 8px 0', fontSize: `${baseSize * 0.875}px`, color: config.secondary_action_color }}>Avg Salary per Employee</p>
              <h4 style={{ margin: 0, fontSize: `${baseSize * 1.75}px`, fontWeight: 700, color: config.text_color }}>₹{Math.round(payrollRecords.reduce((sum, pr) => sum + (parseFloat(pr.baseSalary) || 0), 0) / payrollRecords.length).toLocaleString()}</h4>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const PlaceholderView = ({ icon, title, description, config }) => {
  const baseSize = config.font_size;

  return (
    <div style={{
      backgroundColor: config.surface_color,
      borderRadius: '12px',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
      padding: '48px',
      textAlign: 'center'
    }}>
      <span style={{ fontSize: `${baseSize * 4}px` }}>{icon}</span>
      <h2 style={{
        fontSize: `${baseSize * 1.5}px`,
        fontWeight: 700,
        color: config.text_color,
        margin: '24px 0 12px 0'
      }}>{title}</h2>
      <p style={{
        fontSize: `${baseSize}px`,
        color: config.secondary_action_color,
        margin: 0
      }}>{description}</p>
    </div>
  );
};

const AttendanceView = ({ config, employees, attendanceRecords, onMarkAttendance }) => {
  const baseSize = config.font_size;
  const [attendanceForm, setAttendanceForm] = useState({
    employeeId: '',
    attendanceDate: new Date().toISOString().split('T')[0],
    status: 'Present'
  });

  const handleAttendanceChange = (e) => {
    const { name, value } = e.target;
    setAttendanceForm(prev => ({ ...prev, [name]: value }));
  };

  const handleMarkAttendance = (e) => {
    e.preventDefault();
    if (!attendanceForm.employeeId) {
      alert('Please select an employee');
      return;
    }
    onMarkAttendance(attendanceForm);
    setAttendanceForm({
      employeeId: '',
      attendanceDate: new Date().toISOString().split('T')[0],
      status: 'Present'
    });
  };

  const activeEmployees = employees.filter(e => e.status === 'Active');
  const getEmployeeName = (empId) => {
    return employees.find(e => e.id === empId)?.name || 'Unknown Employee';
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Present': return '#10b981';
      case 'Absent': return '#ef4444';
      case 'Late': return '#f59e0b';
      case 'Leave': return '#8b5cf6';
      default: return '#64748b';
    }
  };

  return (
    <div>
      <div style={{
        backgroundColor: config.surface_color,
        borderRadius: '12px',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        padding: '24px',
        marginBottom: '24px'
      }}>
        <h3 style={{
          fontSize: `${baseSize * 1.25}px`,
          fontWeight: 700,
          color: config.text_color,
          margin: '0 0 16px 0'
        }}>Mark Attendance</h3>
        
        <form onSubmit={handleMarkAttendance} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
          <select
            name="employeeId"
            value={attendanceForm.employeeId}
            onChange={handleAttendanceChange}
            required
            style={{
              padding: '10px',
              borderRadius: '6px',
              border: '1px solid #e2e8f0',
              fontSize: `${baseSize}px`,
              fontFamily: 'inherit'
            }}
          >
            <option value="">Select Active Employee</option>
            {activeEmployees.map(emp => (
              <option key={emp.id} value={emp.id}>{emp.name} ({emp.role})</option>
            ))}
          </select>
          
          <input
            type="date"
            name="attendanceDate"
            value={attendanceForm.attendanceDate}
            onChange={handleAttendanceChange}
            style={{
              padding: '10px',
              borderRadius: '6px',
              border: '1px solid #e2e8f0',
              fontSize: `${baseSize}px`
            }}
          />
          
          <select
            name="status"
            value={attendanceForm.status}
            onChange={handleAttendanceChange}
            style={{
              padding: '10px',
              borderRadius: '6px',
              border: '1px solid #e2e8f0',
              fontSize: `${baseSize}px`,
              fontFamily: 'inherit'
            }}
          >
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
            <option value="Late">Late</option>
            <option value="Leave">Leave</option>
          </select>
          
          <button
            type="submit"
            style={{
              backgroundColor: config.primary_action_color,
              color: 'white',
              padding: '10px 20px',
              borderRadius: '6px',
              border: 'none',
              fontSize: `${baseSize}px`,
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'opacity 0.2s'
            }}
            onMouseOver={(e) => e.target.style.opacity = '0.9'}
            onMouseOut={(e) => e.target.style.opacity = '1'}
          >
            Mark Attendance
          </button>
        </form>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '16px',
        marginBottom: '24px'
      }}>
        <div style={{
          backgroundColor: config.surface_color,
          padding: '16px',
          borderRadius: '8px',
          borderLeft: `4px solid #10b981`
        }}>
          <p style={{
            fontSize: `${baseSize * 0.875}px`,
            fontWeight: 600,
            color: config.secondary_action_color,
            margin: '0 0 8px 0'
          }}>Present Today</p>
          <p style={{
            fontSize: `${baseSize * 1.75}px`,
            fontWeight: 700,
            color: '#10b981',
            margin: 0
          }}>
            {attendanceRecords.filter(r => r.status === 'Present' && r.attendanceDate === new Date().toISOString().split('T')[0]).length}
          </p>
        </div>
        
        <div style={{
          backgroundColor: config.surface_color,
          padding: '16px',
          borderRadius: '8px',
          borderLeft: `4px solid #ef4444`
        }}>
          <p style={{
            fontSize: `${baseSize * 0.875}px`,
            fontWeight: 600,
            color: config.secondary_action_color,
            margin: '0 0 8px 0'
          }}>Absent Today</p>
          <p style={{
            fontSize: `${baseSize * 1.75}px`,
            fontWeight: 700,
            color: '#ef4444',
            margin: 0
          }}>
            {attendanceRecords.filter(r => r.status === 'Absent' && r.attendanceDate === new Date().toISOString().split('T')[0]).length}
          </p>
        </div>
        
        <div style={{
          backgroundColor: config.surface_color,
          padding: '16px',
          borderRadius: '8px',
          borderLeft: `4px solid #f59e0b`
        }}>
          <p style={{
            fontSize: `${baseSize * 0.875}px`,
            fontWeight: 600,
            color: config.secondary_action_color,
            margin: '0 0 8px 0'
          }}>Late Today</p>
          <p style={{
            fontSize: `${baseSize * 1.75}px`,
            fontWeight: 700,
            color: '#f59e0b',
            margin: 0
          }}>
            {attendanceRecords.filter(r => r.status === 'Late' && r.attendanceDate === new Date().toISOString().split('T')[0]).length}
          </p>
        </div>

        <div style={{
          backgroundColor: config.surface_color,
          padding: '16px',
          borderRadius: '8px',
          borderLeft: `4px solid #8b5cf6`
        }}>
          <p style={{
            fontSize: `${baseSize * 0.875}px`,
            fontWeight: 600,
            color: config.secondary_action_color,
            margin: '0 0 8px 0'
          }}>On Leave Today</p>
          <p style={{
            fontSize: `${baseSize * 1.75}px`,
            fontWeight: 700,
            color: '#8b5cf6',
            margin: 0
          }}>
            {attendanceRecords.filter(r => r.status === 'Leave' && r.attendanceDate === new Date().toISOString().split('T')[0]).length}
          </p>
        </div>
      </div>

      {attendanceRecords.length === 0 ? (
        <div style={{
          backgroundColor: config.surface_color,
          borderRadius: '12px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          padding: '48px',
          textAlign: 'center'
        }}>
          <span style={{ fontSize: `${baseSize * 3}px` }}>📅</span>
          <h3 style={{
            fontSize: `${baseSize * 1.25}px`,
            fontWeight: 700,
            color: config.text_color,
            margin: '16px 0 8px 0'
          }}>No Attendance Records</h3>
          <p style={{
            fontSize: `${baseSize}px`,
            color: config.secondary_action_color,
            margin: 0
          }}>Start marking attendance for active employees above</p>
        </div>
      ) : (
        <div style={{
          backgroundColor: config.surface_color,
          borderRadius: '12px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          overflow: 'hidden'
        }}>
          <div style={{
            padding: '24px',
            borderBottom: '1px solid #e2e8f0'
          }}>
            <h3 style={{
              fontSize: `${baseSize * 1.25}px`,
              fontWeight: 700,
              color: config.text_color,
              margin: 0
            }}>Attendance Records</h3>
          </div>
          
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ backgroundColor: config.background_color }}>
                  <th style={{
                    padding: '16px 24px',
                    textAlign: 'left',
                    fontSize: `${baseSize * 0.875}px`,
                    fontWeight: 600,
                    color: config.text_color,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>Employee</th>
                  <th style={{
                    padding: '16px 24px',
                    textAlign: 'left',
                    fontSize: `${baseSize * 0.875}px`,
                    fontWeight: 600,
                    color: config.text_color,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>Date</th>
                  <th style={{
                    padding: '16px 24px',
                    textAlign: 'left',
                    fontSize: `${baseSize * 0.875}px`,
                    fontWeight: 600,
                    color: config.text_color,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {[...attendanceRecords].reverse().map((record, idx) => (
                  <tr key={idx} style={{ borderTop: '1px solid #e2e8f0' }}>
                    <td style={{
                      padding: '16px 24px',
                      fontSize: `${baseSize}px`,
                      fontWeight: 500,
                      color: config.text_color
                    }}>{getEmployeeName(record.employeeId)}</td>
                    <td style={{
                      padding: '16px 24px',
                      fontSize: `${baseSize}px`,
                      color: config.secondary_action_color
                    }}>{new Date(record.attendanceDate).toLocaleDateString('en-US')}</td>
                    <td style={{
                      padding: '16px 24px'
                    }}>
                      <span style={{
                        backgroundColor: getStatusColor(record.status),
                        color: 'white',
                        padding: '6px 12px',
                        borderRadius: '4px',
                        fontSize: `${baseSize * 0.875}px`,
                        fontWeight: 500
                      }}>
                        {record.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

const PayrollView = ({ config, payrollRecords, employees, onAddPayroll }) => {
  const baseSize = config.font_size;
  const [payrollForm, setPayrollForm] = useState({
    employeeId: '',
    baseSalary: '',
    bonus: '',
    deductions: '',
    paymentMonth: new Date().toISOString().split('T')[0].slice(0, 7)
  });

  const handlePayrollChange = (e) => {
    const { name, value } = e.target;
    setPayrollForm(prev => ({ ...prev, [name]: value }));
  };

  const handleAddPayroll = (e) => {
    e.preventDefault();
    if (!payrollForm.employeeId || !payrollForm.baseSalary) {
      alert('Please fill in employee and base salary');
      return;
    }
    onAddPayroll(payrollForm);
    setPayrollForm({
      employeeId: '',
      baseSalary: '',
      bonus: '',
      deductions: '',
      paymentMonth: new Date().toISOString().split('T')[0].slice(0, 7)
    });
  };

  const getEmployeeName = (empId) => {
    return employees.find(e => e.id === empId)?.name || 'Unknown Employee';
  };

  return (
    <div>
      <div style={{
        backgroundColor: config.surface_color,
        borderRadius: '12px',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        padding: '24px',
        marginBottom: '24px'
      }}>
        <h3 style={{
          fontSize: `${baseSize * 1.25}px`,
          fontWeight: 700,
          color: config.text_color,
          margin: '0 0 16px 0'
        }}>Add Payroll Record</h3>
        
        <form onSubmit={handleAddPayroll} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
          <select
            name="employeeId"
            value={payrollForm.employeeId}
            onChange={handlePayrollChange}
            required
            style={{
              padding: '10px',
              borderRadius: '6px',
              border: '1px solid #e2e8f0',
              fontSize: `${baseSize}px`,
              fontFamily: 'inherit'
            }}
          >
            <option value="">Select Employee</option>
            {employees.map(emp => (
              <option key={emp.id} value={emp.id}>{emp.name}</option>
            ))}
          </select>
          
          <input
            type="number"
            name="baseSalary"
            placeholder="Base Salary"
            value={payrollForm.baseSalary}
            onChange={handlePayrollChange}
            required
            style={{
              padding: '10px',
              borderRadius: '6px',
              border: '1px solid #e2e8f0',
              fontSize: `${baseSize}px`
            }}
          />
          
          <input
            type="number"
            name="bonus"
            placeholder="Bonus (optional)"
            value={payrollForm.bonus}
            onChange={handlePayrollChange}
            style={{
              padding: '10px',
              borderRadius: '6px',
              border: '1px solid #e2e8f0',
              fontSize: `${baseSize}px`
            }}
          />
          
          <input
            type="number"
            name="deductions"
            placeholder="Deductions (optional)"
            value={payrollForm.deductions}
            onChange={handlePayrollChange}
            style={{
              padding: '10px',
              borderRadius: '6px',
              border: '1px solid #e2e8f0',
              fontSize: `${baseSize}px`
            }}
          />
          
          <input
            type="month"
            name="paymentMonth"
            value={payrollForm.paymentMonth}
            onChange={handlePayrollChange}
            style={{
              padding: '10px',
              borderRadius: '6px',
              border: '1px solid #e2e8f0',
              fontSize: `${baseSize}px`
            }}
          />
          
          <button
            type="submit"
            style={{
              backgroundColor: config.primary_action_color,
              color: 'white',
              padding: '10px 20px',
              borderRadius: '6px',
              border: 'none',
              fontSize: `${baseSize}px`,
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'opacity 0.2s'
            }}
            onMouseOver={(e) => e.target.style.opacity = '0.9'}
            onMouseOut={(e) => e.target.style.opacity = '1'}
          >
            Add Payroll
          </button>
        </form>
      </div>

      {payrollRecords.length === 0 ? (
        <div style={{
          backgroundColor: config.surface_color,
          borderRadius: '12px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          padding: '48px',
          textAlign: 'center'
        }}>
          <span style={{ fontSize: `${baseSize * 3}px` }}>💰</span>
          <h3 style={{
            fontSize: `${baseSize * 1.25}px`,
            fontWeight: 700,
            color: config.text_color,
            margin: '16px 0 8px 0'
          }}>No Payroll Records</h3>
          <p style={{
            fontSize: `${baseSize}px`,
            color: config.secondary_action_color,
            margin: 0
          }}>Add payroll records for employees above</p>
        </div>
      ) : (
        <div style={{
          backgroundColor: config.surface_color,
          borderRadius: '12px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          overflow: 'hidden'
        }}>
          <div style={{
            padding: '24px',
            borderBottom: '1px solid #e2e8f0'
          }}>
            <h3 style={{
              fontSize: `${baseSize * 1.25}px`,
              fontWeight: 700,
              color: config.text_color,
              margin: 0
            }}>Payroll Records</h3>
          </div>
          
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ backgroundColor: config.background_color }}>
                  <th style={{
                    padding: '16px 24px',
                    textAlign: 'left',
                    fontSize: `${baseSize * 0.875}px`,
                    fontWeight: 600,
                    color: config.text_color,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>Employee</th>
                  <th style={{
                    padding: '16px 24px',
                    textAlign: 'left',
                    fontSize: `${baseSize * 0.875}px`,
                    fontWeight: 600,
                    color: config.text_color,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>Base Salary</th>
                  <th style={{
                    padding: '16px 24px',
                    textAlign: 'left',
                    fontSize: `${baseSize * 0.875}px`,
                    fontWeight: 600,
                    color: config.text_color,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>Bonus</th>
                  <th style={{
                    padding: '16px 24px',
                    textAlign: 'left',
                    fontSize: `${baseSize * 0.875}px`,
                    fontWeight: 600,
                    color: config.text_color,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>Deductions</th>
                  <th style={{
                    padding: '16px 24px',
                    textAlign: 'left',
                    fontSize: `${baseSize * 0.875}px`,
                    fontWeight: 600,
                    color: config.text_color,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>Net Pay</th>
                  <th style={{
                    padding: '16px 24px',
                    textAlign: 'left',
                    fontSize: `${baseSize * 0.875}px`,
                    fontWeight: 600,
                    color: config.text_color,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>Month</th>
                </tr>
              </thead>
              <tbody>
                {payrollRecords.map((record, idx) => {
                  const netPay = (parseFloat(record.baseSalary) || 0) + (parseFloat(record.bonus) || 0) - (parseFloat(record.deductions) || 0);
                  return (
                    <tr key={idx} style={{ borderTop: '1px solid #e2e8f0' }}>
                      <td style={{
                        padding: '16px 24px',
                        fontSize: `${baseSize}px`,
                        fontWeight: 500,
                        color: config.text_color
                      }}>{getEmployeeName(record.employeeId)}</td>
                      <td style={{
                        padding: '16px 24px',
                        fontSize: `${baseSize}px`,
                        color: config.secondary_action_color
                      }}>₹{parseFloat(record.baseSalary).toFixed(2)}</td>
                      <td style={{
                        padding: '16px 24px',
                        fontSize: `${baseSize}px`,
                        color: '#10b981'
                      }}>₹{parseFloat(record.bonus || 0).toFixed(2)}</td>
                      <td style={{
                        padding: '16px 24px',
                        fontSize: `${baseSize}px`,
                        color: '#ef4444'
                      }}>₹{parseFloat(record.deductions || 0).toFixed(2)}</td>
                      <td style={{
                        padding: '16px 24px',
                        fontSize: `${baseSize}px`,
                        fontWeight: 600,
                        color: config.primary_action_color
                      }}>₹{netPay.toFixed(2)}</td>
                      <td style={{
                        padding: '16px 24px',
                        fontSize: `${baseSize}px`,
                        color: config.secondary_action_color
                      }}>{record.paymentMonth}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

function App({ user, onLogout }) {
  const [config] = useState(defaultConfig);
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [payrollRecords, setPayrollRecords] = useState([]);
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', department: '', role: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const addEmployee = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/employees/add', form);
      const created = res.data;
      const newEmployee = {
        id: created._id,
        name: created.name,
        email: created.email,
        department: created.department,
        role: created.role,
        status: created.status || 'Active',
        joinDate: created.joinDate ? new Date(created.joinDate).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]
      };
      setEmployees(prev => [...prev, newEmployee]);
      alert('Employee added');
      setForm({ name: '', email: '', department: '', role: '' });
    } catch (err) {
      console.error(err);
      alert('Error adding employee');
    }
  };

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const res = await axios.get('/api/employees');
        const list = (res.data || []).map(emp => ({
          id: emp._id,
          name: emp.name,
          email: emp.email,
          department: emp.department,
          role: emp.role,
          status: emp.status || 'Active',
          joinDate: emp.joinDate ? new Date(emp.joinDate).toISOString().split('T')[0] : ''
        }));
        setEmployees(list);
      } catch (err) {
        console.error('Error fetching employees', err);
      }
    };
    fetchEmployees();
  }, []);

  

  const addPayroll = async (payrollForm) => {
    try {
      console.log('Sending payroll payload:', payrollForm);
      const response = await axios.post('/api/employees/payroll/add', payrollForm);
      console.log('Payroll response:', response.data);
      const newPayrollRecord = {
        ...payrollForm,
        employeeId: payrollForm.employeeId
      };
      setPayrollRecords([...payrollRecords, newPayrollRecord]);
      alert('Payroll record added successfully');
    } catch (err) {
      console.error('Payroll error:', err.response?.data || err.message);
      alert(err.response?.data?.error || 'Error adding payroll record');
    }
  };

  const markAttendance = async (attendanceForm) => {
    try {
      console.log('Sending attendance payload:', attendanceForm);
      const response = await axios.post('/api/employees/attendance/add', attendanceForm);
      console.log('Attendance response:', response.data);
      const newAttendanceRecord = {
        ...attendanceForm,
        employeeId: attendanceForm.employeeId
      };
      setAttendanceRecords([...attendanceRecords, newAttendanceRecord]);
      alert('Attendance marked successfully');
    } catch (err) {
      console.error('Attendance error:', err.response?.data || err.message);
      alert(err.response?.data?.error || 'Error marking attendance');
    }
  };

  const markEmployeeOnLeave = async (employeeId) => {
    try {
      await axios.put(`/api/employees/${employeeId}`, { status: 'On Leave' });
      const updatedEmployees = employees.map(emp =>
        emp.id === employeeId ? { ...emp, status: 'On Leave' } : emp
      );
      setEmployees(updatedEmployees);
      alert('Employee marked as On Leave');
    } catch (err) {
      console.error(err);
      alert('Error marking employee on leave');
    }
  };

  const markEmployeeRemote = async (employeeId) => {
    try {
      await axios.put(`/api/employees/${employeeId}`, { status: 'Remote' });
      const updatedEmployees = employees.map(emp =>
        emp.id === employeeId ? { ...emp, status: 'Remote' } : emp
      );
      setEmployees(updatedEmployees);
      alert('Employee marked as Remote');
    } catch (err) {
      console.error(err);
      alert('Error marking employee remote');
    }
  };

  const removeEmployee = async (employeeId) => {
    try {
      await axios.delete(`/api/employees/${employeeId}`);
      const filteredEmployees = employees.filter(emp => emp.id !== employeeId);
      setEmployees(filteredEmployees);
      alert('Employee removed successfully');
    } catch (err) {
      console.error('Delete error:', err.response?.data || err.message);
      alert(err.response?.data?.error || 'Error removing employee');
    }
  };

  const getViewTitle = () => {
    const titles = {
      dashboard: config.dashboard_title,
      employees: 'Employee Management',
      departments: 'Departments',
      reports: 'Reports & Analytics',
      attendance: 'Attendance Tracking',
      payroll: 'Payroll Management',
      settings: 'Settings'
    };
    return titles[currentView] || config.dashboard_title;
  };

  const getViewSubtitle = () => {
    const subtitles = {
      dashboard: config.welcome_message,
      employees: 'View and manage all employee records',
      departments: 'View department structure and team composition',
      reports: 'View performance metrics and insights',
      attendance: 'Monitor employee attendance and time logs',
      payroll: 'Handle employee compensation and benefits',
      settings: 'Configure system preferences'
    };
    return subtitles[currentView] || config.welcome_message;
  };

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <DashboardView
            config={config}
            employees={employees}
            onViewEmployee={setSelectedEmployee}
          />
        );
      case 'employees':
        return (
          <EmployeesView
            config={config}
            employees={employees}
            onViewEmployee={setSelectedEmployee}
            onMarkLeave={markEmployeeOnLeave}
            onMarkRemote={markEmployeeRemote}
            onRemoveEmployee={removeEmployee}
          />
        );
      case 'departments':
        return (
          <DepartmentsView
            config={config}
            employees={employees}
          />
        );
      case 'reports':
        return (
          <ReportsView
            config={config}
            employees={employees}
            payrollRecords={payrollRecords}
            attendanceRecords={attendanceRecords}
          />
        );
      case 'attendance':
        return (
          <AttendanceView
            config={config}
            employees={employees}
            attendanceRecords={attendanceRecords}
            onMarkAttendance={markAttendance}
          />
        );
      case 'payroll':
        return (
          <PayrollView
            config={config}
            payrollRecords={payrollRecords}
            employees={employees}
            onAddPayroll={addPayroll}
          />
        );
      case 'settings':
        return (
          <PlaceholderView
            icon="⚙️"
            title="System Settings"
            description="Customize your dashboard preferences and notifications."
            config={config}
          />
        );
      default:
        return null;
    }
  };

  const baseSize = config.font_size;
  const fontStack = `${config.font_family}, system-ui, -apple-system, sans-serif`;

  return (
    <div style={{
      width: '100%',
      height: '100vh',
      display: 'flex',
      backgroundColor: config.background_color,
      fontFamily: fontStack,
      color: config.text_color,
      overflow: 'hidden'
    }}>
      <Sidebar
        config={config}
        currentView={currentView}
        onViewChange={setCurrentView}
        user={user}
      />

      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        minWidth: 0
      }}>
        <header style={{
          backgroundColor: config.surface_color,
          borderBottom: '1px solid #e2e8f0',
          padding: '24px 32px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <h1 style={{
                fontSize: `${baseSize * 2}px`,
                fontWeight: 700,
                color: config.text_color,
                margin: '0 0 8px 0'
              }}>{getViewTitle()}</h1>
              <p style={{
                fontSize: `${baseSize * 1.125}px`,
                color: config.secondary_action_color,
                margin: 0
              }}>{getViewSubtitle()}</p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              {user && (
                <div style={{ textAlign: 'right', marginRight: '8px' }}>
                  <div style={{ fontWeight: 700, color: config.text_color }}>{user.name || user.username || user.email}</div>
                  <div style={{ fontSize: `${baseSize * 0.875}px`, color: config.secondary_action_color }}>{user.email}</div>
                </div>
              )}
              <button
                onClick={() => typeof onLogout === 'function' && onLogout()}
                style={{
                  backgroundColor: config.primary_action_color,
                  color: 'white',
                  border: 'none',
                  padding: '8px 12px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: 600
                }}
              >Sign Out</button>
            </div>
          </div>
        </header>

        <main style={{
          flex: 1,
          padding: '32px',
          overflowY: 'auto'
        }}>
          {(currentView === 'dashboard' || currentView === 'employees') && (
            <div style={{ marginBottom: '32px' }}>
              <form onSubmit={addEmployee} style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '16px',
                backgroundColor: config.surface_color,
                padding: '28px',
                borderRadius: '12px',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
                border: '1px solid #e2e8f0'
              }}>
                <div style={{ gridColumn: '1 / -1' }}>
                  <h3 style={{
                    fontSize: `${baseSize * 1.125}px`,
                    fontWeight: 700,
                    color: config.text_color,
                    margin: '0 0 16px 0'
                  }}>Add New Employee</h3>
                </div>
              
              <input
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
                required
                style={{
                  padding: '12px 16px',
                  borderRadius: '8px',
                  border: '2px solid #e2e8f0',
                  fontSize: `${baseSize}px`,
                  fontFamily: 'inherit',
                  transition: 'all 0.3s ease'
                }}
              />
              
              <input
                name="email"
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                required
                style={{
                  padding: '12px 16px',
                  borderRadius: '8px',
                  border: '2px solid #e2e8f0',
                  fontSize: `${baseSize}px`,
                  fontFamily: 'inherit',
                  transition: 'all 0.3s ease'
                }}
              />
              
              <input
                name="department"
                placeholder="Department"
                value={form.department}
                onChange={handleChange}
                style={{
                  padding: '12px 16px',
                  borderRadius: '8px',
                  border: '2px solid #e2e8f0',
                  fontSize: `${baseSize}px`,
                  fontFamily: 'inherit',
                  transition: 'all 0.3s ease'
                }}
              />
              
              <input
                name="role"
                placeholder="Job Role"
                value={form.role}
                onChange={handleChange}
                style={{
                  padding: '12px 16px',
                  borderRadius: '8px',
                  border: '2px solid #e2e8f0',
                  fontSize: `${baseSize}px`,
                  fontFamily: 'inherit',
                  transition: 'all 0.3s ease'
                }}
              />
              
              <button
                type="submit"
                style={{
                  gridColumn: '1 / -1',
                  padding: '14px 28px',
                  backgroundColor: config.primary_action_color,
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: `${baseSize}px`,
                  fontWeight: 600,
                  letterSpacing: '0.5px',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 6px 20px rgba(59, 130, 246, 0.4)';
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 12px rgba(59, 130, 246, 0.3)';
                }}
              >+ Add Employee</button>
              </form>
            </div>
          )}
          {renderContent()}
        </main>
      </div>

      <EmployeeModal
        employee={selectedEmployee}
        onClose={() => setSelectedEmployee(null)}
        config={config}
      />
    </div>
  );
}


  export default App;
