import React from 'react';
import ClaimFilingModal from '../claims/ClaimFilingModal';
import { 
  Plus, 
  FileText, 
  AlertTriangle, 
  CreditCard, 
  Users, 
  BarChart3,
  Star,
  Zap,
  ArrowRight
} from 'lucide-react';

const quickActions = [
  {
    title: 'Create Policy',
    description: 'Start new policy application',
    icon: FileText,
    color: 'bg-blue-500 hover:bg-blue-600',
    textColor: 'text-blue-600',
    bgColor: 'bg-blue-50',
    href: '/policies/new',
    shortcut: 'Ctrl+P',
  },
  {
    title: 'File FNOL',
    description: 'Register new claim',
    icon: AlertTriangle,
    color: 'bg-orange-500 hover:bg-orange-600',
    textColor: 'text-orange-600',
    bgColor: 'bg-orange-50',
    href: '/claims/new',
    shortcut: 'Ctrl+C',
  },
  {
    title: 'Process Payment',
    description: 'Handle customer payment',
    icon: CreditCard,
    color: 'bg-green-500 hover:bg-green-600',
    textColor: 'text-green-600',
    bgColor: 'bg-green-50',
    href: '/billing/payment',
    shortcut: 'Ctrl+$',
  },
  {
    title: 'Add Customer',
    description: 'Create customer profile',
    icon: Users,
    color: 'bg-purple-500 hover:bg-purple-600',
    textColor: 'text-purple-600',
    bgColor: 'bg-purple-50',
    href: '/customers/new',
    shortcut: 'Ctrl+U',
  },
  {
    title: 'Generate Report',
    description: 'Create custom reports',
    icon: BarChart3,
    color: 'bg-indigo-500 hover:bg-indigo-600',
    textColor: 'text-indigo-600',
    bgColor: 'bg-indigo-50',
    href: '/reports/new',
    shortcut: 'Ctrl+R',
  },
];

const favoriteActions = [
  { name: 'Auto Policy Template', icon: FileText, count: 23 },
  { name: 'Claims Dashboard', icon: AlertTriangle, count: 15 },
  { name: 'Customer Search', icon: Users, count: 31 },
  { name: 'Monthly Reports', icon: BarChart3, count: 8 },
];

export default function QuickAccessWidgets() {
  const [showClaimModal, setShowClaimModal] = React.useState(false);

  return (
    <>
      <div className="space-y-6">
      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-gray-900">Quick Actions</h3>
            <Zap className="h-5 w-5 text-yellow-500" />
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 gap-3">
            {quickActions.map((action) => (
              <button
                key={action.title}
                onClick={() => {
                  if (action.title === 'File FNOL') {
                    setShowClaimModal(true);
                  }
                }}
                className={`group flex items-center justify-between p-4 rounded-lg border-2 border-transparent hover:border-gray-200 transition-all duration-200 ${action.bgColor} hover:shadow-md`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg bg-white shadow-sm`}>
                    <action.icon className={`h-5 w-5 ${action.textColor}`} />
                  </div>
                  <div className="text-left">
                    <h4 className="text-sm font-medium text-gray-900">{action.title}</h4>
                    <p className="text-xs text-gray-600">{action.description}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-gray-500 font-mono">{action.shortcut}</span>
                  <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-gray-600 transition-colors" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Favorites/Bookmarks */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-gray-900">Favorites</h3>
            <Star className="h-5 w-5 text-yellow-500" />
          </div>
        </div>

        <div className="p-6">
          <div className="space-y-3">
            {favoriteActions.map((favorite) => (
              <button
                key={favorite.name}
                className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors group"
              >
                <div className="flex items-center space-x-3">
                  <favorite.icon className="h-4 w-4 text-gray-400 group-hover:text-gray-600" />
                  <span className="text-sm text-gray-700 group-hover:text-gray-900">{favorite.name}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-gray-500">{favorite.count} uses</span>
                  <ArrowRight className="h-3 w-3 text-gray-400 group-hover:text-gray-600" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Power User Tips */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200 p-6">
        <div className="flex items-start space-x-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Zap className="h-5 w-5 text-blue-600" />
          </div>
          <div>
            <h4 className="text-sm font-medium text-blue-900 mb-2">Power User Tip</h4>
            <p className="text-sm text-blue-700 mb-3">
              Use keyboard shortcuts to navigate faster. Press <kbd className="px-2 py-1 bg-white rounded text-xs font-mono">Ctrl+K</kbd> to open the command palette.
            </p>
            <button className="text-xs text-blue-600 hover:text-blue-800 font-medium">
              View all shortcuts →
            </button>
          </div>
        </div>
      </div>
      </div>

      {/* Claim Filing Modal */}
      <ClaimFilingModal
        isOpen={showClaimModal}
        onClose={() => setShowClaimModal(false)}
        onClaimFiled={() => {
          // Optionally refresh data or show success message
          console.log('Claim filed successfully');
        }}
      />
    </>
  );
}