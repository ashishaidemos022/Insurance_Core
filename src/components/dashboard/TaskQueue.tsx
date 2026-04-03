import React, { useState } from 'react';
import { useTasks } from '../../hooks/useSupabaseData';
import { FileText, AlertTriangle, DollarSign, User, Clock, Filter } from 'lucide-react';

const typeIcons = {
  policy: FileText,
  claim: AlertTriangle,
  billing: DollarSign,
  fraud: AlertTriangle,
};

const priorityColors = {
  urgent: 'bg-red-100 text-red-800 border-red-200',
  high: 'bg-orange-100 text-orange-800 border-orange-200',
  medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  low: 'bg-green-100 text-green-800 border-green-200',
};

export default function TaskQueue() {
  const { data: tasks, loading } = useTasks();
  const [filterType, setFilterType] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');

  const filteredTasks = tasks?.filter((task: any) => {
    const typeMatch = filterType === 'all' || task.type === filterType;
    const priorityMatch = filterPriority === 'all' || task.priority === filterPriority;
    return typeMatch && priorityMatch;
  }) || [];

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Task Queue</h3>
        </div>
        <div className="p-6">
          <div className="animate-pulse space-y-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-20 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium text-gray-900">Task Queue</h3>
          <div className="flex space-x-2">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="text-sm border border-gray-300 rounded-md px-3 py-1"
            >
              <option value="all">All Types</option>
              <option value="policy">Policy</option>
              <option value="claim">Claim</option>
              <option value="billing">Billing</option>
              <option value="fraud">Fraud</option>
            </select>
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="text-sm border border-gray-300 rounded-md px-3 py-1"
            >
              <option value="all">All Priorities</option>
              <option value="urgent">Urgent</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>
      </div>

      <div className="divide-y divide-gray-200">
        {filteredTasks.map((task: any) => {
          const IconComponent = typeIcons[task.type as keyof typeof typeIcons] || FileText;
          const assigneeName = task.app_users?.name || 'Unassigned';
          const customerName = task.customers ? `${task.customers.first_name} ${task.customers.last_name}` : 'Unknown Customer';
          
          return (
            <div key={task.id} className="px-6 py-4 hover:bg-gray-50 cursor-pointer">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <IconComponent className="h-5 w-5 text-gray-400" />
                  <div>
                    <h4 className="text-sm font-medium text-gray-900">{task.title}</h4>
                    <p className="text-sm text-gray-500">{task.description}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                    priorityColors[task.priority as keyof typeof priorityColors]
                  }`}>
                    {task.priority}
                  </span>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between text-sm text-gray-500">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center">
                    <User className="h-4 w-4 mr-1" />
                    {assigneeName}
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    Due {new Date(task.due_date).toLocaleDateString()}
                  </div>
                </div>
                <span className="capitalize">{task.status.replace('_', ' ')}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}