import React, { useState } from 'react';
import { Users, Settings, BarChart3, Database, Shield, AlertTriangle, CheckCircle, Activity } from 'lucide-react';

const systemStats = {
  totalUsers: 1247,
  activeUsers: 189,
  totalPolicies: 12847,
  openClaims: 347,
  systemUptime: '99.9%',
  apiResponseTime: '127ms',
  errorRate: '0.02%',
  lastBackup: '2024-01-15T02:00:00',
};

const recentActions = [
  {
    id: '1',
    action: 'User Created',
    user: 'New agent: Jennifer Wilson',
    timestamp: '2024-01-15T14:30:00',
    type: 'user',
  },
  {
    id: '2',
    action: 'System Configuration',
    user: 'Updated claim processing rules',
    timestamp: '2024-01-15T11:20:00',
    type: 'config',
  },
  {
    id: '3',
    action: 'Data Export',
    user: 'Monthly reports generated',
    timestamp: '2024-01-15T09:00:00',
    type: 'data',
  },
  {
    id: '4',
    action: 'Security Alert',
    user: 'Failed login attempts detected',
    timestamp: '2024-01-15T08:45:00',
    type: 'security',
  },
];

const adminModules = [
  {
    title: 'User Management',
    description: 'Manage users, roles, and permissions',
    icon: Users,
    color: 'bg-blue-500 hover:bg-blue-600',
    stats: '1,247 users',
  },
  {
    title: 'System Configuration',
    description: 'Configure system settings and parameters',
    icon: Settings,
    color: 'bg-gray-500 hover:bg-gray-600',
    stats: '23 configurations',
  },
  {
    title: 'Analytics & Reports',
    description: 'View system analytics and generate reports',
    icon: BarChart3,
    color: 'bg-green-500 hover:bg-green-600',
    stats: '156 reports',
  },
  {
    title: 'Database Management',
    description: 'Monitor database health and performance',
    icon: Database,
    color: 'bg-purple-500 hover:bg-purple-600',
    stats: '99.9% uptime',
  },
  {
    title: 'Security Center',
    description: 'Monitor security events and access logs',
    icon: Shield,
    color: 'bg-red-500 hover:bg-red-600',
    stats: '3 alerts',
  },
  {
    title: 'System Health',
    description: 'Monitor system performance and status',
    icon: Activity,
    color: 'bg-indigo-500 hover:bg-indigo-600',
    stats: 'All systems operational',
  },
];

export default function AdminPanel() {
  const [activeModule, setActiveModule] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-900">System Administration</h1>
        <p className="text-gray-600 mt-1">Manage system configuration, users, and monitor performance</p>
      </div>

      {/* System Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Users</p>
              <p className="text-2xl font-bold text-gray-900">{systemStats.totalUsers.toLocaleString()}</p>
              <p className="text-sm text-green-600">{systemStats.activeUsers} active</p>
            </div>
            <Users className="h-8 w-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">System Uptime</p>
              <p className="text-2xl font-bold text-gray-900">{systemStats.systemUptime}</p>
              <p className="text-sm text-green-600">Excellent</p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">API Response</p>
              <p className="text-2xl font-bold text-gray-900">{systemStats.apiResponseTime}</p>
              <p className="text-sm text-green-600">Optimal</p>
            </div>
            <Activity className="h-8 w-8 text-purple-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Error Rate</p>
              <p className="text-2xl font-bold text-gray-900">{systemStats.errorRate}</p>
              <p className="text-sm text-green-600">Low</p>
            </div>
            <AlertTriangle className="h-8 w-8 text-orange-500" />
          </div>
        </div>
      </div>

      {/* Admin Modules */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {adminModules.map((module) => (
          <button
            key={module.title}
            onClick={() => setActiveModule(module.title)}
            className={`${module.color} text-white p-6 rounded-lg text-left transition-all duration-200 group`}
          >
            <div className="flex items-center justify-between mb-4">
              <module.icon className="h-8 w-8" />
              <div className="text-right">
                <div className="text-xs opacity-90">{module.stats}</div>
              </div>
            </div>
            <h3 className="text-lg font-semibold mb-2">{module.title}</h3>
            <p className="text-sm opacity-90">{module.description}</p>
          </button>
        ))}
      </div>

      {/* Recent Administrative Actions */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Recent Administrative Actions</h3>
        </div>

        <div className="divide-y divide-gray-200">
          {recentActions.map((action) => (
            <div key={action.id} className="px-6 py-4 hover:bg-gray-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-gray-100 rounded-lg">
                    {action.type === 'user' && <Users className="h-4 w-4 text-blue-600" />}
                    {action.type === 'config' && <Settings className="h-4 w-4 text-gray-600" />}
                    {action.type === 'data' && <Database className="h-4 w-4 text-green-600" />}
                    {action.type === 'security' && <Shield className="h-4 w-4 text-red-600" />}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{action.action}</p>
                    <p className="text-sm text-gray-500">{action.user}</p>
                  </div>
                </div>
                <div className="text-sm text-gray-500">
                  {new Date(action.timestamp).toLocaleString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* System Health Monitoring */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Database Status</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Connection Pool</span>
              <span className="text-sm font-medium text-green-600">Healthy</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Query Performance</span>
              <span className="text-sm font-medium text-green-600">Optimal</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Last Backup</span>
              <span className="text-sm font-medium text-gray-900">
                {new Date(systemStats.lastBackup).toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Integration Status</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Payment Gateway</span>
              <span className="flex items-center text-sm font-medium text-green-600">
                <CheckCircle className="h-4 w-4 mr-1" />
                Connected
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Document Storage</span>
              <span className="flex items-center text-sm font-medium text-green-600">
                <CheckCircle className="h-4 w-4 mr-1" />
                Connected
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Email Service</span>
              <span className="flex items-center text-sm font-medium text-yellow-600">
                <AlertTriangle className="h-4 w-4 mr-1" />
                Limited
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}