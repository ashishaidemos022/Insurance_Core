import React, { useState } from 'react';
import { useTasks, useClaims, usePolicies } from '../../hooks/useSupabaseData';
import { 
  AlertTriangle, 
  FileText, 
  DollarSign, 
  Shield, 
  Clock, 
  User, 
  Filter,
  ChevronRight,
  Zap
} from 'lucide-react';

const taskTypes = {
  fnol: { icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-100' },
  underwriting: { icon: FileText, color: 'text-blue-600', bg: 'bg-blue-100' },
  assignment: { icon: User, color: 'text-purple-600', bg: 'bg-purple-100' },
  endorsement: { icon: FileText, color: 'text-green-600', bg: 'bg-green-100' },
  fraud: { icon: Shield, color: 'text-orange-600', bg: 'bg-orange-100' },
};

const priorityColors = {
  urgent: 'border-l-red-500 bg-red-50',
  high: 'border-l-orange-500 bg-orange-50',
  medium: 'border-l-yellow-500 bg-yellow-50',
  low: 'border-l-green-500 bg-green-50',
};

export default function WorkQueue() {
  const [activeFilter, setActiveFilter] = useState('all');
  const { data: claims } = useClaims();
  const { data: policies } = usePolicies();

  // Mock work queue items based on real data
  const workQueueItems = [
    // FNOLs from recent claims
    ...claims.filter(c => c.status === 'FNOL Received').slice(0, 3).map(claim => ({
      id: `fnol-${claim.id}`,
      type: 'fnol',
      title: 'FNOL Review Required',
      description: `${claim.type} claim from ${claim.customers?.first_name} ${claim.customers?.last_name}`,
      priority: claim.priority?.toLowerCase() || 'medium',
      dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
      assignee: 'Unassigned',
      customerName: `${claim.customers?.first_name} ${claim.customers?.last_name}`,
      reference: claim.claim_number,
    })),
    
    // Policy applications
    ...policies.filter(p => p.status === 'Renewal Pending').slice(0, 2).map(policy => ({
      id: `underwriting-${policy.id}`,
      type: 'underwriting',
      title: 'Policy Renewal Review',
      description: `${policy.type} policy renewal for ${policy.customers?.first_name} ${policy.customers?.last_name}`,
      priority: 'medium',
      dueDate: policy.expiration_date,
      assignee: policy.app_users?.name || 'Unassigned',
      customerName: `${policy.customers?.first_name} ${policy.customers?.last_name}`,
      reference: policy.policy_number,
    })),
    
    // Claims needing assignment
    ...claims.filter(c => !c.adjuster_id && c.status !== 'Closed - Paid' && c.status !== 'Closed - Denied').slice(0, 2).map(claim => ({
      id: `assignment-${claim.id}`,
      type: 'assignment',
      title: 'Adjuster Assignment Needed',
      description: `${claim.type} claim requires adjuster assignment`,
      priority: claim.priority?.toLowerCase() || 'medium',
      dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
      assignee: 'Unassigned',
      customerName: `${claim.customers?.first_name} ${claim.customers?.last_name}`,
      reference: claim.claim_number,
    })),
  ];

  const filteredItems = activeFilter === 'all' 
    ? workQueueItems 
    : workQueueItems.filter(item => item.type === activeFilter);

  const getTimeUntilDue = (dueDate: string) => {
    const due = new Date(dueDate);
    const now = new Date();
    const diffTime = due.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'Overdue';
    if (diffDays === 0) return 'Due Today';
    if (diffDays === 1) return 'Due Tomorrow';
    return `Due in ${diffDays} days`;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Header with Filters */}
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h3 className="text-lg font-medium text-gray-900">Work Queue</h3>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              {filteredItems.length} items
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <select 
              value={activeFilter}
              onChange={(e) => setActiveFilter(e.target.value)}
              className="text-sm border border-gray-300 rounded-md px-3 py-1"
            >
              <option value="all">All Tasks</option>
              <option value="fnol">FNOLs</option>
              <option value="underwriting">Underwriting</option>
              <option value="assignment">Assignments</option>
              <option value="endorsement">Endorsements</option>
              <option value="fraud">Fraud Alerts</option>
            </select>
          </div>
        </div>
      </div>

      {/* Work Queue Items */}
      <div className="divide-y divide-gray-200">
        {filteredItems.map((item) => {
          const typeConfig = taskTypes[item.type as keyof typeof taskTypes];
          const IconComponent = typeConfig?.icon || FileText;
          const timeUntilDue = getTimeUntilDue(item.dueDate);
          const isOverdue = timeUntilDue === 'Overdue';
          const isDueToday = timeUntilDue === 'Due Today';
          
          return (
            <div 
              key={item.id} 
              className={`px-6 py-4 hover:bg-gray-50 cursor-pointer border-l-4 ${
                priorityColors[item.priority as keyof typeof priorityColors]
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`p-2 rounded-lg ${typeConfig?.bg}`}>
                    <IconComponent className={`h-5 w-5 ${typeConfig?.color}`} />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h4 className="text-sm font-medium text-gray-900">{item.title}</h4>
                      {(isOverdue || isDueToday) && (
                        <Zap className={`h-4 w-4 ${isOverdue ? 'text-red-500' : 'text-yellow-500'}`} />
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                    
                    <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                      <div className="flex items-center">
                        <User className="h-3 w-3 mr-1" />
                        {item.customerName}
                      </div>
                      <div className="flex items-center">
                        <FileText className="h-3 w-3 mr-1" />
                        {item.reference}
                      </div>
                      <div className="flex items-center">
                        <Clock className={`h-3 w-3 mr-1 ${isOverdue ? 'text-red-500' : isDueToday ? 'text-yellow-500' : ''}`} />
                        <span className={isOverdue ? 'text-red-600 font-medium' : isDueToday ? 'text-yellow-600 font-medium' : ''}>
                          {timeUntilDue}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <span className="text-xs text-gray-500">
                    Assigned to: {item.assignee}
                  </span>
                  <ChevronRight className="h-4 w-4 text-gray-400" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredItems.length === 0 && (
        <div className="px-6 py-12 text-center">
          <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Tasks in Queue</h3>
          <p className="text-gray-500">All tasks are up to date. Great work!</p>
        </div>
      )}
    </div>
  );
}