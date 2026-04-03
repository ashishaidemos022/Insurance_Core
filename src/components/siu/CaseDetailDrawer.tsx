import React, { useState } from 'react';
import { 
  X, 
  Shield, 
  FileText, 
  CheckSquare, 
  Clock, 
  Network,
  Phone,
  Mail,
  AlertTriangle,
  User,
  MapPin,
  Calendar,
  DollarSign,
  Eye,
  Download,
  Upload,
  MessageSquare,
  TrendingUp,
  Activity
} from 'lucide-react';

interface CaseDetailDrawerProps {
  case_: any;
  isOpen: boolean;
  onClose: () => void;
}

const mockDocuments = [
  { id: 1, name: 'Police Report.pdf', type: 'Evidence', uploadDate: '2024-01-15', size: '2.3 MB' },
  { id: 2, name: 'Accident Photos.zip', type: 'Evidence', uploadDate: '2024-01-14', size: '15.7 MB' },
  { id: 3, name: 'Witness Statement.pdf', type: 'Evidence', uploadDate: '2024-01-13', size: '890 KB' },
  { id: 4, name: 'Medical Records.pdf', type: 'Medical', uploadDate: '2024-01-12', size: '4.2 MB' },
];

const mockTasks = [
  { id: 1, task: 'Request police report', completed: true, assignee: 'Sarah Johnson', dueDate: '2024-01-10' },
  { id: 2, task: 'Interview claimant', completed: true, assignee: 'Mike Chen', dueDate: '2024-01-12' },
  { id: 3, task: 'Verify witness statements', completed: false, assignee: 'Sarah Johnson', dueDate: '2024-01-18' },
  { id: 4, task: 'Review medical records', completed: false, assignee: 'Lisa Rodriguez', dueDate: '2024-01-20' },
  { id: 5, task: 'Site inspection', completed: false, assignee: 'Unassigned', dueDate: '2024-01-22' },
];

const mockTimeline = [
  { id: 1, action: 'Case opened', user: 'System', timestamp: '2024-01-10T09:00:00', type: 'system' },
  { id: 2, action: 'Assigned to Sarah Johnson', user: 'Mike Chen', timestamp: '2024-01-10T10:30:00', type: 'assignment' },
  { id: 3, action: 'Police report requested', user: 'Sarah Johnson', timestamp: '2024-01-10T14:15:00', type: 'action' },
  { id: 4, action: 'Note added: Customer seems nervous during call', user: 'Sarah Johnson', timestamp: '2024-01-11T11:20:00', type: 'note' },
  { id: 5, action: 'Risk score elevated to High', user: 'AI System', timestamp: '2024-01-12T16:45:00', type: 'ai' },
  { id: 6, action: 'Case escalated to supervisor', user: 'Sarah Johnson', timestamp: '2024-01-13T09:30:00', type: 'escalation' },
];

const mockNetworkData = [
  { id: 1, entity: 'John Smith (Customer)', type: 'customer', connections: 3, risk: 'Medium' },
  { id: 2, entity: 'ABC Auto Repair', type: 'vendor', connections: 12, risk: 'High' },
  { id: 3, entity: 'Dr. Williams (Medical)', type: 'medical', connections: 8, risk: 'Low' },
  { id: 4, entity: 'Jane Doe (Witness)', type: 'witness', connections: 1, risk: 'Low' },
];

export default function CaseDetailDrawer({ case_, isOpen, onClose }: CaseDetailDrawerProps) {
  const [activeTab, setActiveTab] = useState('overview');

  if (!isOpen) return null;

  const tabs = [
    { id: 'overview', name: 'Overview', icon: Shield },
    { id: 'evidence', name: 'Evidence', icon: FileText },
    { id: 'tasks', name: 'Tasks', icon: CheckSquare },
    { id: 'timeline', name: 'Timeline', icon: Clock },
    { id: 'network', name: 'Network', icon: Network },
  ];

  const getActionIcon = (type: string) => {
    switch (type) {
      case 'system': return Activity;
      case 'assignment': return User;
      case 'action': return CheckSquare;
      case 'note': return MessageSquare;
      case 'ai': return TrendingUp;
      case 'escalation': return AlertTriangle;
      default: return Activity;
    }
  };

  const getActionColor = (type: string) => {
    switch (type) {
      case 'system': return 'text-gray-500';
      case 'assignment': return 'text-blue-500';
      case 'action': return 'text-green-500';
      case 'note': return 'text-purple-500';
      case 'ai': return 'text-orange-500';
      case 'escalation': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
      
      <div className="absolute right-0 top-0 h-full w-full max-w-4xl bg-white shadow-xl">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-red-50">
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-red-100 rounded-lg">
                <Shield className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Case Details</h2>
                <p className="text-sm text-gray-600">{case_.claimNumber} • {case_.customerName}</p>
              </div>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Tab Navigation */}
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-red-500 text-red-600'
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
          <div className="flex-1 overflow-y-auto p-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* AI Risk Insights */}
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <TrendingUp className="h-5 w-5 text-orange-600 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-medium text-orange-900">AI Risk Insights</h4>
                      <p className="text-sm text-orange-700 mt-1">{case_.aiInsight}</p>
                      <div className="mt-2">
                        <span className="text-xs text-orange-600 font-medium">Risk Factors Detected:</span>
                        <ul className="mt-1 text-xs text-orange-700">
                          {case_.riskFactors.map((factor: string, index: number) => (
                            <li key={index}>• {factor}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Claim Summary */}
                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Claim Summary</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="flex items-center text-sm">
                        <User className="h-4 w-4 text-gray-400 mr-2" />
                        <span className="text-gray-600">Customer:</span>
                        <span className="font-medium ml-2">{case_.customerName}</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <FileText className="h-4 w-4 text-gray-400 mr-2" />
                        <span className="text-gray-600">Claim Type:</span>
                        <span className="font-medium ml-2">{case_.type}</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                        <span className="text-gray-600">Incident Date:</span>
                        <span className="font-medium ml-2">{new Date(case_.incidentDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center text-sm">
                        <MapPin className="h-4 w-4 text-gray-400 mr-2" />
                        <span className="text-gray-600">Location:</span>
                        <span className="font-medium ml-2">{case_.location}</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <DollarSign className="h-4 w-4 text-gray-400 mr-2" />
                        <span className="text-gray-600">Claim Amount:</span>
                        <span className="font-medium ml-2">${case_.claimAmount?.toLocaleString() || 'TBD'}</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <User className="h-4 w-4 text-gray-400 mr-2" />
                        <span className="text-gray-600">Investigator:</span>
                        <span className="font-medium ml-2">{case_.investigator}</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4">
                    <span className="text-sm text-gray-600">Description:</span>
                    <p className="text-sm text-gray-900 mt-1">{case_.description}</p>
                  </div>
                </div>

                {/* Key Metadata */}
                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Key Metadata</h4>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Customer ID:</span>
                      <p className="font-mono text-xs text-gray-900 mt-1">{case_.customerId}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Policy ID:</span>
                      <p className="font-mono text-xs text-gray-900 mt-1">{case_.policyId}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Case ID:</span>
                      <p className="font-mono text-xs text-gray-900 mt-1">{case_.id}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'evidence' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h4 className="text-lg font-medium text-gray-900">Evidence & Documents</h4>
                  <button className="bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-700 flex items-center">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Document
                  </button>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <TrendingUp className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                      <h5 className="text-sm font-medium text-blue-900">AI Document Analysis</h5>
                      <p className="text-sm text-blue-700 mt-1">
                        Suspicious patterns detected in submitted documentation. Medical report timing inconsistent with claimed injury severity.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  {mockDocuments.map((doc) => (
                    <div key={doc.id} className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <FileText className="h-5 w-5 text-gray-400" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">{doc.name}</p>
                          <p className="text-xs text-gray-500">{doc.type} • {doc.size} • {new Date(doc.uploadDate).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button className="text-blue-600 hover:text-blue-800">
                          <Eye className="h-4 w-4" />
                        </button>
                        <button className="text-green-600 hover:text-green-800">
                          <Download className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'tasks' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h4 className="text-lg font-medium text-gray-900">Investigation Tasks</h4>
                  <button className="bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-700">
                    Add Task
                  </button>
                </div>

                <div className="space-y-3">
                  {mockTasks.map((task) => (
                    <div key={task.id} className={`p-4 border rounded-lg ${task.completed ? 'bg-green-50 border-green-200' : 'bg-white border-gray-200'}`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                            task.completed ? 'bg-green-500 border-green-500' : 'border-gray-300'
                          }`}>
                            {task.completed && <CheckSquare className="h-3 w-3 text-white" />}
                          </div>
                          <div>
                            <p className={`text-sm font-medium ${task.completed ? 'text-green-900 line-through' : 'text-gray-900'}`}>
                              {task.task}
                            </p>
                            <p className="text-xs text-gray-500">
                              Assigned to: {task.assignee} • Due: {new Date(task.dueDate).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {!task.completed && new Date(task.dueDate) < new Date() && (
                            <span className="text-xs text-red-600 font-medium">Overdue</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'timeline' && (
              <div className="space-y-6">
                <h4 className="text-lg font-medium text-gray-900">Case History</h4>
                
                <div className="flow-root">
                  <ul className="-mb-8">
                    {mockTimeline.map((event, eventIdx) => {
                      const IconComponent = getActionIcon(event.type);
                      const iconColor = getActionColor(event.type);
                      
                      return (
                        <li key={event.id}>
                          <div className="relative pb-8">
                            {eventIdx !== mockTimeline.length - 1 && (
                              <span className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200" />
                            )}
                            <div className="relative flex space-x-3">
                              <div>
                                <span className={`h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center ring-8 ring-white`}>
                                  <IconComponent className={`h-4 w-4 ${iconColor}`} />
                                </span>
                              </div>
                              <div className="min-w-0 flex-1 pt-1.5">
                                <div>
                                  <p className="text-sm font-medium text-gray-900">{event.action}</p>
                                  <p className="text-sm text-gray-500">by {event.user}</p>
                                </div>
                                <div className="mt-2 text-sm text-gray-700">
                                  <time>{new Date(event.timestamp).toLocaleString()}</time>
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
            )}

            {activeTab === 'network' && (
              <div className="space-y-6">
                <h4 className="text-lg font-medium text-gray-900">Network Analysis</h4>
                
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <Network className="h-5 w-5 text-purple-600 mt-0.5" />
                    <div>
                      <h5 className="text-sm font-medium text-purple-900">Network Insights</h5>
                      <p className="text-sm text-purple-700 mt-1">
                        Customer has connections to 3 other suspicious claims through shared repair shop and medical provider.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  {mockNetworkData.map((entity) => (
                    <div key={entity.id} className="p-4 bg-white border border-gray-200 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{entity.entity}</p>
                          <p className="text-xs text-gray-500 capitalize">{entity.type} • {entity.connections} connections</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                            entity.risk === 'High' ? 'bg-red-100 text-red-800' :
                            entity.risk === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-green-100 text-green-800'
                          }`}>
                            {entity.risk} Risk
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="border-t border-gray-200 p-6 bg-gray-50">
            <div className="flex items-center justify-between">
              <div className="flex space-x-3">
                <button className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 flex items-center">
                  <FileText className="h-4 w-4 mr-2" />
                  Request Documentation
                </button>
                <button className="bg-green-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-green-700 flex items-center">
                  <Phone className="h-4 w-4 mr-2" />
                  Call Customer
                </button>
              </div>
              <div className="flex space-x-3">
                <button className="bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-700 flex items-center">
                  <AlertTriangle className="h-4 w-4 mr-2" />
                  Escalate Case
                </button>
                <button className="bg-green-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-green-700 flex items-center">
                  <CheckSquare className="h-4 w-4 mr-2" />
                  Approve & Close
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}