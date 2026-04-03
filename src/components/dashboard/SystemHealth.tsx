import React, { useState } from 'react';
import { 
  Activity, 
  CheckCircle, 
  AlertTriangle, 
  XCircle, 
  Clock,
  Database,
  Wifi,
  Shield,
  Zap,
  BarChart3
} from 'lucide-react';

const systemMetrics = {
  apiStatus: {
    policy: { status: 'operational', responseTime: '127ms', uptime: '99.9%' },
    claims: { status: 'operational', responseTime: '143ms', uptime: '99.8%' },
    billing: { status: 'degraded', responseTime: '289ms', uptime: '98.2%' },
    notifications: { status: 'operational', responseTime: '89ms', uptime: '100%' },
  },
  queueMetrics: {
    fnolQueue: { current: 12, average: 8, sla: '< 2 hours', status: 'warning' },
    underwritingQueue: { current: 34, average: 28, sla: '< 24 hours', status: 'good' },
    claimsQueue: { current: 67, average: 45, sla: '< 4 hours', status: 'critical' },
    paymentQueue: { current: 3, average: 5, sla: '< 1 hour', status: 'good' },
  },
  slaMonitoring: {
    avgResponseTime: '156ms',
    p95ResponseTime: '342ms',
    errorRate: '0.02%',
    availability: '99.7%',
    lastIncident: '2024-01-10T14:30:00Z',
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'operational':
    case 'good':
      return { icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-100' };
    case 'degraded':
    case 'warning':
      return { icon: AlertTriangle, color: 'text-yellow-500', bg: 'bg-yellow-100' };
    case 'outage':
    case 'critical':
      return { icon: XCircle, color: 'text-red-500', bg: 'bg-red-100' };
    default:
      return { icon: Activity, color: 'text-gray-500', bg: 'bg-gray-100' };
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'operational':
    case 'good':
      return 'text-green-800 bg-green-100';
    case 'degraded':
    case 'warning':
      return 'text-yellow-800 bg-yellow-100';
    case 'outage':
    case 'critical':
      return 'text-red-800 bg-red-100';
    default:
      return 'text-gray-800 bg-gray-100';
  }
};

export default function SystemHealth() {
  const [activeTab, setActiveTab] = useState('api');

  const tabs = [
    { id: 'api', name: 'API Status', icon: Wifi },
    { id: 'queues', name: 'Queue Health', icon: BarChart3 },
    { id: 'sla', name: 'SLA Monitoring', icon: Clock },
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <h3 className="text-lg font-medium text-gray-900">System Health</h3>
            <Activity className="h-5 w-5 text-green-500" />
          </div>
          <div className="flex items-center space-x-2">
            <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-green-600 font-medium">All Systems Operational</span>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8 px-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center py-3 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <tab.icon className="h-4 w-4 mr-2" />
              {tab.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="p-6">
        {activeTab === 'api' && (
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-gray-900 mb-4">API Integration Status</h4>
            {Object.entries(systemMetrics.apiStatus).map(([service, metrics]) => {
              const { icon: StatusIcon, color, bg } = getStatusIcon(metrics.status);
              
              return (
                <div key={service} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${bg}`}>
                      <StatusIcon className={`h-4 w-4 ${color}`} />
                    </div>
                    <div>
                      <h5 className="text-sm font-medium text-gray-900 capitalize">
                        {service} Service
                      </h5>
                      <p className="text-xs text-gray-600">
                        Response: {metrics.responseTime} • Uptime: {metrics.uptime}
                      </p>
                    </div>
                  </div>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(metrics.status)}`}>
                    {metrics.status}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'queues' && (
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-gray-900 mb-4">Queue Backlog Metrics</h4>
            {Object.entries(systemMetrics.queueMetrics).map(([queue, metrics]) => {
              const { icon: StatusIcon, color, bg } = getStatusIcon(metrics.status);
              const isAboveAverage = metrics.current > metrics.average;
              
              return (
                <div key={queue} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${bg}`}>
                        <StatusIcon className={`h-4 w-4 ${color}`} />
                      </div>
                      <div>
                        <h5 className="text-sm font-medium text-gray-900">
                          {queue.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                        </h5>
                        <p className="text-xs text-gray-600">SLA: {metrics.sla}</p>
                      </div>
                    </div>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(metrics.status)}`}>
                      {metrics.status}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-4">
                      <div>
                        <span className="text-gray-600">Current: </span>
                        <span className={`font-medium ${isAboveAverage ? 'text-red-600' : 'text-green-600'}`}>
                          {metrics.current}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-600">Average: </span>
                        <span className="font-medium text-gray-900">{metrics.average}</span>
                      </div>
                    </div>
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          metrics.status === 'critical' ? 'bg-red-500' :
                          metrics.status === 'warning' ? 'bg-yellow-500' : 'bg-green-500'
                        }`}
                        style={{ width: `${Math.min((metrics.current / (metrics.average * 2)) * 100, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'sla' && (
          <div className="space-y-6">
            <h4 className="text-sm font-medium text-gray-900 mb-4">SLA Performance Monitoring</h4>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-blue-600">Avg Response Time</p>
                    <p className="text-2xl font-bold text-blue-900">{systemMetrics.slaMonitoring.avgResponseTime}</p>
                  </div>
                  <Zap className="h-8 w-8 text-blue-500" />
                </div>
              </div>
              
              <div className="bg-green-50 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-green-600">System Availability</p>
                    <p className="text-2xl font-bold text-green-900">{systemMetrics.slaMonitoring.availability}</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-green-500" />
                </div>
              </div>
              
              <div className="bg-yellow-50 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-yellow-600">P95 Response Time</p>
                    <p className="text-2xl font-bold text-yellow-900">{systemMetrics.slaMonitoring.p95ResponseTime}</p>
                  </div>
                  <BarChart3 className="h-8 w-8 text-yellow-500" />
                </div>
              </div>
              
              <div className="bg-red-50 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-red-600">Error Rate</p>
                    <p className="text-2xl font-bold text-red-900">{systemMetrics.slaMonitoring.errorRate}</p>
                  </div>
                  <AlertTriangle className="h-8 w-8 text-red-500" />
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-900">Last Incident</p>
                  <p className="text-sm text-gray-600">
                    {new Date(systemMetrics.slaMonitoring.lastIncident).toLocaleString()}
                  </p>
                </div>
                <Shield className="h-6 w-6 text-gray-400" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}