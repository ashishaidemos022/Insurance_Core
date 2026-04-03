
import React from 'react';
import { useActivities } from '../../hooks/useSupabaseData';
import { FileText, AlertTriangle, DollarSign, User, Clock } from 'lucide-react';

const getActivityIcon = (type: string) => {
  switch (type) {
    case 'policy': return { icon: FileText, color: 'text-blue-500' };
    case 'claim': return { icon: AlertTriangle, color: 'text-orange-500' };
    case 'payment': return { icon: DollarSign, color: 'text-green-500' };
    case 'customer': return { icon: User, color: 'text-purple-500' };
    default: return { icon: FileText, color: 'text-gray-500' };
  }
};

const getTimeAgo = (date: string) => {
  // Add implementation here
  return date;
};

export default function ActivityFeed() {
  const { data: activities, loading } = useActivities();

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Recent Activity</h3>
        </div>
        <div className="px-6 py-4">
          <div className="animate-pulse space-y-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="flex space-x-3">
                <div className="h-8 w-8 bg-gray-200 rounded-full"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Recent Activity</h3>
      </div>
      <div className="px-6 py-4">
        <div className="flow-root">
          <ul className="-mb-8">
            {activities?.map((activity, activityIdx) => {
              const { icon: IconComponent, color } = getActivityIcon(activity.type);
              const customerName = activity.customers ? `${activity.customers.first_name} ${activity.customers.last_name}` : '';
              const policyNumber = activity.policies?.policy_number || '';
              const claimNumber = activity.claims?.claim_number || '';
              
              return (
                <li key={activity.id}>
                  <div className="relative pb-8">
                    {activityIdx !== activities.length - 1 ? (
                      <span
                        className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200"
                        aria-hidden="true"
                      />
                    ) : null}
                    <div className="relative flex space-x-3">
                      <div>
                        <span className={`h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center ring-8 ring-white`}>
                          <IconComponent className={`h-5 w-5 ${color}`} />
                        </span>
                      </div>
                      <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {activity.title}
                          </p>
                          <p className="text-sm text-gray-500">
                            {activity.description}
                          </p>
                        </div>
                        <div className="text-right text-sm whitespace-nowrap text-gray-500">
                          <div className="flex items-center">
                            <Clock className="h-3 w-3 mr-1" />
                            {getTimeAgo(activity.created_at)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}