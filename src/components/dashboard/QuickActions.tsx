import React from 'react';
import { Plus, FileText, AlertTriangle, CreditCard, Users, Settings } from 'lucide-react';

const quickActions = [
  {
    title: 'Create Policy',
    description: 'Start a new policy application',
    icon: FileText,
    color: 'bg-blue-500 hover:bg-blue-600',
    href: '/policies/new',
  },
  {
    title: 'Register Claim',
    description: 'File a new insurance claim',
    icon: AlertTriangle,
    color: 'bg-orange-500 hover:bg-orange-600',
    href: '/claims/new',
  },
  {
    title: 'Add Customer',
    description: 'Create new customer profile',
    icon: Users,
    color: 'bg-green-500 hover:bg-green-600',
    href: '/customers/new',
  },
  {
    title: 'Process Payment',
    description: 'Handle customer payment',
    icon: CreditCard,
    color: 'bg-purple-500 hover:bg-purple-600',
    href: '/billing/payment',
  },
  {
    title: 'Generate Report',
    description: 'Create custom reports',
    icon: Settings,
    color: 'bg-indigo-500 hover:bg-indigo-600',
    href: '/reports/new',
  },
  {
    title: 'Bulk Operations',
    description: 'Perform bulk actions',
    icon: Plus,
    color: 'bg-gray-500 hover:bg-gray-600',
    href: '/admin/bulk',
  },
];

export default function QuickActions() {
  return (
    <div className="bg-white rounded-lg shadow">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Quick Actions</h3>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 gap-4">
          {quickActions.map((action) => (
            <button
              key={action.title}
              className={`flex items-center p-4 rounded-lg text-left transition-all duration-200 ${action.color} text-white group`}
            >
              <action.icon className="h-6 w-6 flex-shrink-0" />
              <div className="ml-3">
                <h4 className="text-sm font-medium">{action.title}</h4>
                <p className="text-xs opacity-90">{action.description}</p>
              </div>
              <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                <Plus className="h-4 w-4" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}