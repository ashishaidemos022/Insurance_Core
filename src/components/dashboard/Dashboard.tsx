import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import KPITiles from './KPITiles';
import WorkQueue from './WorkQueue';
import RecentActivity from './RecentActivity';
import ChartsAnalytics from './ChartsAnalytics';
import QuickAccessWidgets from './QuickAccessWidgets';
import CustomerAlerts from './CustomerAlerts';
import SystemHealth from './SystemHealth';

export default function Dashboard() {
  const { user } = useAuth();

  const getRoleBasedGreeting = () => {
    switch (user?.role) {
      case 'policy_admin':
        return 'Policy Administration Dashboard';
      case 'claims_adjuster':
        return 'Claims Management Dashboard';
      case 'billing_admin':
        return 'Billing Administration Dashboard';
      case 'super_admin':
        return 'System Administration Dashboard';
      default:
        return 'Insurance Core Dashboard';
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{getRoleBasedGreeting()}</h1>
            <p className="text-gray-600 mt-1">
              Welcome back, {user?.name} • {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>
          <div className="text-right text-sm text-gray-500">
            <div>Last updated: {new Date().toLocaleTimeString()}</div>
            <div className="mt-1">
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                System Operational
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Tiles Section */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Key Performance Indicators</h2>
        <KPITiles />
      </div>

      {/* Main Dashboard Grid */}
      <div className="space-y-6">
        {/* Work Queue and Quick Actions Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Work Queue & Tasks</h2>
            <WorkQueue />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <QuickAccessWidgets />
          </div>
        </div>

        {/* Charts & Analytics */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Analytics & Insights</h2>
          <ChartsAnalytics />
        </div>

        {/* Customer Alerts */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Customer Alerts</h2>
          <CustomerAlerts />
        </div>

        {/* Recent Activity */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <RecentActivity />
        </div>

        {/* System Health (Admin Only) */}
        {user?.role === 'super_admin' && (
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">System Health</h2>
            <SystemHealth />
          </div>
        )}
      </div>
    </div>
  );
}