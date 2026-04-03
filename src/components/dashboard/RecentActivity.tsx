import React, { useState } from 'react';
import { useActivities, usePolicies, useClaims, usePayments } from '../../hooks/useSupabaseData';
import { 
  FileText, 
  AlertTriangle, 
  DollarSign, 
  User, 
  Clock, 
  Filter,
  Activity,
  CheckCircle,
  XCircle,
  Edit
} from 'lucide-react';

const getActivityIcon = (type: string) => {
  switch (type) {
    case 'policy': return { icon: FileText, color: 'text-blue-500', bg: 'bg-blue-100' };
    case 'claim': return { icon: AlertTriangle, color: 'text-orange-500', bg: 'bg-orange-100' };
    case 'payment': return { icon: DollarSign, color: 'text-green-500', bg: 'bg-green-100' };
    case 'customer': return { icon: User, color: 'text-purple-500', bg: 'bg-purple-100' };
    default: return { icon: Activity, color: 'text-gray-500', bg: 'bg-gray-100' };
  }
};

const getActionIcon = (action: string) => {
  if (action.includes('created') || action.includes('filed')) return CheckCircle;
  if (action.includes('cancelled') || action.includes('denied')) return XCircle;
  if (action.includes('updated') || action.includes('modified')) return Edit;
  return Activity;
};

const getTimeAgo = (date: string) => {
  const now = new Date();
  const activityDate = new Date(date);
  const diffTime = Math.abs(now.getTime() - activityDate.getTime());
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
  const diffMinutes = Math.floor(diffTime / (1000 * 60));

  if (diffDays > 0) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  if (diffHours > 0) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
  if (diffMinutes > 0) return `${diffMinutes} minute${diffMinutes > 1 ? 's' : ''} ago`;
  return 'Just now';
};

export default function RecentActivity() {
  const [filterType, setFilterType] = useState('all');
  const { data: policies } = usePolicies();
  const { data: claims } = useClaims();
  const { data: payments } = usePayments();

  // Generate recent activities from real data
  const generateActivities = () => {
    const activities = [];

    // Recent policy activities
    policies.slice(0, 5).forEach(policy => {
      const customerName = policy.customers ? `${policy.customers.first_name} ${policy.customers.last_name}` : 'Unknown Customer';
      activities.push({
        id: `policy-${policy.id}`,
        type: 'policy',
        title: 'Policy Created',
        description: `${policy.type} policy created for ${customerName}`,
        customerName,
        reference: policy.policy_number,
        timestamp: policy.created_at || new Date().toISOString(),
        agent: policy.app_users?.name || 'System',
        value: `$${policy.premium}/year`,
      });
    });

    // Recent claim activities
    claims.slice(0, 5).forEach(claim => {
      const customerName = claim.customers ? `${claim.customers.first_name} ${claim.customers.last_name}` : 'Unknown Customer';
      const action = claim.status === 'FNOL Received' ? 'filed' : 
                   claim.status?.includes('Closed') ? 'closed' : 'updated';
      
      activities.push({
        id: `claim-${claim.id}`,
        type: 'claim',
        title: `Claim ${action.charAt(0).toUpperCase() + action.slice(1)}`,
        description: `${claim.type} claim ${action} for ${customerName}`,
        customerName,
        reference: claim.claim_number,
        timestamp: claim.created_at || new Date().toISOString(),
        agent: claim.app_users?.name || 'System',
        value: claim.claim_amount ? `$${claim.claim_amount.toLocaleString()}` : 'TBD',
      });
    });

    // Recent payment activities
    payments.slice(0, 3).forEach(payment => {
      const customerName = payment.customers ? `${payment.customers.first_name} ${payment.customers.last_name}` : 'Unknown Customer';
      activities.push({
        id: `payment-${payment.id}`,
        type: 'payment',
        title: 'Payment Processed',
        description: `Payment of $${payment.amount} processed for ${customerName}`,
        customerName,
        reference: payment.payment_number,
        timestamp: payment.created_at || new Date().toISOString(),
        agent: 'System',
        value: `$${payment.amount}`,
      });
    });

    // Sort by timestamp (most recent first)
    return activities.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  };

  const activities = generateActivities();
  const filteredActivities = filterType === 'all' 
    ? activities 
    : activities.filter(activity => activity.type === filterType);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <h3 className="text-lg font-medium text-gray-900">Recent Activity</h3>
            <Activity className="h-5 w-5 text-blue-500" />
          </div>
          
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <select 
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="text-sm border border-gray-300 rounded-md px-3 py-1"
            >
              <option value="all">All Activity</option>
              <option value="policy">Policies</option>
              <option value="claim">Claims</option>
              <option value="payment">Payments</option>
              <option value="customer">Customers</option>
            </select>
          </div>
        </div>
      </div>

      {/* Activity Feed */}
      <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
        {filteredActivities.map((activity, activityIdx) => {
          const { icon: IconComponent, color, bg } = getActivityIcon(activity.type);
          const ActionIcon = getActionIcon(activity.title);
          
          return (
            <div key={activity.id} className="px-6 py-4 hover:bg-gray-50">
              <div className="relative pb-4">
                {activityIdx !== filteredActivities.length - 1 && (
                  <span
                    className="absolute top-8 left-4 -ml-px h-full w-0.5 bg-gray-200"
                    aria-hidden="true"
                  />
                )}
                <div className="relative flex space-x-3">
                  <div>
                    <span className={`h-8 w-8 rounded-full ${bg} flex items-center justify-center ring-4 ring-white`}>
                      <IconComponent className={`h-4 w-4 ${color}`} />
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <p className="text-sm font-medium text-gray-900">
                          {activity.title}
                        </p>
                        <ActionIcon className="h-3 w-3 text-gray-400" />
                      </div>
                      <div className="text-right text-xs text-gray-500">
                        <div className="flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          {getTimeAgo(activity.timestamp)}
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      {activity.description}
                    </p>
                    <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center">
                          <User className="h-3 w-3 mr-1" />
                          {activity.agent}
                        </div>
                        <div className="flex items-center">
                          <FileText className="h-3 w-3 mr-1" />
                          {activity.reference}
                        </div>
                      </div>
                      <div className="font-medium text-gray-700">
                        {activity.value}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredActivities.length === 0 && (
        <div className="px-6 py-12 text-center">
          <Activity className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Recent Activity</h3>
          <p className="text-gray-500">
            {filterType === 'all' 
              ? 'No recent activity to display.' 
              : `No recent ${filterType} activity.`
            }
          </p>
        </div>
      )}
    </div>
  );
}