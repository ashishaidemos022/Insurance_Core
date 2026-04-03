import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Briefcase, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  FileText,
  Users,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  Edit,
  Star
} from 'lucide-react';

interface BrokerProfileProps {
  broker: any;
  onBack: () => void;
}

// Mock customer data for this broker
const mockCustomers = [
  {
    id: 'CUST-001',
    name: 'John Smith',
    policyNumber: 'P-2024-001234',
    productType: 'Auto Insurance',
    status: 'Active',
    premium: 1200,
    joinDate: '2023-06-15',
  },
  {
    id: 'CUST-002',
    name: 'Mary Johnson',
    policyNumber: 'P-2024-001235',
    productType: 'Homeowners',
    status: 'Active',
    premium: 850,
    joinDate: '2023-08-22',
  },
  {
    id: 'CUST-003',
    name: 'Robert Davis',
    policyNumber: 'P-2024-001236',
    productType: 'Commercial',
    status: 'Renewal Pending',
    premium: 3200,
    joinDate: '2022-12-10',
  },
];

// Mock activity timeline
const mockActivity = [
  {
    id: 1,
    type: 'policy',
    title: 'New Policy Sold',
    description: 'Auto insurance policy for Sarah Wilson',
    timestamp: '2024-01-15T10:30:00',
    value: '$1,450',
  },
  {
    id: 2,
    type: 'commission',
    title: 'Commission Payout',
    description: 'Monthly commission payment processed',
    timestamp: '2024-01-10T09:00:00',
    value: '$8,750',
  },
  {
    id: 3,
    type: 'renewal',
    title: 'Policy Renewal',
    description: 'Homeowners policy renewed for Mike Chen',
    timestamp: '2024-01-08T14:20:00',
    value: '$920',
  },
  {
    id: 4,
    type: 'customer',
    title: 'New Customer Onboarded',
    description: 'Jennifer Martinez joined via broker referral',
    timestamp: '2024-01-05T11:15:00',
    value: 'New Customer',
  },
];

// Mock commission trend data (last 6 months)
const commissionTrend = [
  { month: 'Aug', amount: 9200 },
  { month: 'Sep', amount: 11500 },
  { month: 'Oct', amount: 8900 },
  { month: 'Nov', amount: 12300 },
  { month: 'Dec', amount: 10800 },
  { month: 'Jan', amount: 13400 },
];

const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case 'active':
      return 'bg-green-100 text-green-800';
    case 'renewal pending':
      return 'bg-yellow-100 text-yellow-800';
    case 'expired':
      return 'bg-red-100 text-red-800';
    case 'cancelled':
      return 'bg-gray-100 text-gray-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const getTierColor = (tier: string) => {
  switch (tier.toLowerCase()) {
    case 'platinum':
      return 'bg-purple-100 text-purple-800';
    case 'gold':
      return 'bg-yellow-100 text-yellow-800';
    case 'silver':
      return 'bg-gray-100 text-gray-800';
    case 'bronze':
      return 'bg-orange-100 text-orange-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const getActivityIcon = (type: string) => {
  switch (type) {
    case 'policy': return { icon: FileText, color: 'text-blue-500', bg: 'bg-blue-100' };
    case 'commission': return { icon: DollarSign, color: 'text-green-500', bg: 'bg-green-100' };
    case 'renewal': return { icon: Calendar, color: 'text-purple-500', bg: 'bg-purple-100' };
    case 'customer': return { icon: Users, color: 'text-orange-500', bg: 'bg-orange-100' };
    default: return { icon: FileText, color: 'text-gray-500', bg: 'bg-gray-100' };
  }
};

export default function BrokerProfile({ broker, onBack }: BrokerProfileProps) {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', name: 'Overview' },
    { id: 'customers', name: 'Customers' },
    { id: 'performance', name: 'Performance' },
    { id: 'activity', name: 'Activity' },
  ];

  const maxCommission = Math.max(...commissionTrend.map(item => item.amount));

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center text-blue-600 hover:text-blue-800 font-medium"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Brokers
      </button>

      {/* Broker Header */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="h-20 w-20 rounded-full bg-white bg-opacity-20 flex items-center justify-center">
                <span className="text-2xl font-bold text-white">
                  {broker.firstName[0]}{broker.lastName[0]}
                </span>
              </div>
              <div className="text-white">
                <h1 className="text-3xl font-bold">{broker.firstName} {broker.lastName}</h1>
                <p className="text-blue-100">{broker.id} • {broker.agency}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(broker.status)}`}>
                    {broker.status}
                  </span>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTierColor(broker.performanceTier)}`}>
                    <Star className="h-3 w-3 mr-1" />
                    {broker.performanceTier}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="text-right text-white">
              <div className="text-sm text-blue-100">Commission YTD</div>
              <div className="text-3xl font-bold">${broker.commissionYTD.toLocaleString()}</div>
              <div className="text-sm text-blue-100 flex items-center justify-end mt-1">
                <TrendingUp className="h-4 w-4 mr-1" />
                +15.2% vs last year
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="flex items-center text-sm">
              <Mail className="h-4 w-4 text-gray-400 mr-2" />
              <span className="text-gray-600">{broker.email}</span>
            </div>
            <div className="flex items-center text-sm">
              <Phone className="h-4 w-4 text-gray-400 mr-2" />
              <span className="text-gray-600">{broker.phone}</span>
            </div>
            <div className="flex items-center text-sm">
              <MapPin className="h-4 w-4 text-gray-400 mr-2" />
              <span className="text-gray-600">{broker.region}</span>
            </div>
            <div className="flex items-center text-sm">
              <Calendar className="h-4 w-4 text-gray-400 mr-2" />
              <span className="text-gray-600">Joined {new Date(broker.dateJoined).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Customers Handled</p>
              <p className="text-2xl font-bold text-gray-900">{broker.customersHandled}</p>
            </div>
            <Users className="h-8 w-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Policies Managed</p>
              <p className="text-2xl font-bold text-gray-900">{broker.policiesManaged}</p>
            </div>
            <FileText className="h-8 w-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Commission Rate</p>
              <p className="text-2xl font-bold text-gray-900">{broker.commissionPercentage}%</p>
            </div>
            <DollarSign className="h-8 w-8 text-purple-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">License Status</p>
              <p className="text-sm font-bold text-green-600">Valid</p>
              <p className="text-xs text-gray-500">Expires {new Date(broker.licenseExpiry).toLocaleDateString()}</p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-500" />
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-lg shadow">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* License Information */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">License Information</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">License Number:</span>
                    <span className="font-medium">{broker.licenseNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Expiry Date:</span>
                    <span className="font-medium">{new Date(broker.licenseExpiry).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Commission Rate:</span>
                    <span className="font-medium">{broker.commissionPercentage}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Performance Tier:</span>
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getTierColor(broker.performanceTier)}`}>
                      {broker.performanceTier}
                    </span>
                  </div>
                </div>
              </div>

              {/* Commission Trend */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Commission Trend (6 Months)</h3>
                <div className="grid grid-cols-6 gap-2">
                  {commissionTrend.map((item) => (
                    <div key={item.month} className="text-center">
                      <div className="text-xs text-gray-500 mb-2">{item.month}</div>
                      <div className="h-16 bg-gray-200 rounded relative flex items-end justify-center">
                        <div
                          className="w-full bg-blue-500 rounded-b"
                          style={{ height: `${(item.amount / maxCommission) * 100}%` }}
                        ></div>
                      </div>
                      <div className="text-xs text-gray-700 mt-1">${(item.amount / 1000).toFixed(0)}K</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'customers' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-medium text-gray-900">Customer Portfolio</h3>
                <div className="text-sm text-gray-600">
                  {mockCustomers.length} customers • ${mockCustomers.reduce((sum, c) => sum + c.premium, 0).toLocaleString()} total premium
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Customer
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Policy
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Product Type
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Premium
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Join Date
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {mockCustomers.map((customer) => (
                      <tr key={customer.id} className="hover:bg-gray-50 cursor-pointer">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                              <span className="text-xs font-medium text-blue-600">
                                {customer.name.split(' ').map(n => n[0]).join('')}
                              </span>
                            </div>
                            <div className="ml-3">
                              <div className="text-sm font-medium text-gray-900">{customer.name}</div>
                              <div className="text-sm text-gray-500">{customer.id}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {customer.policyNumber}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {customer.productType}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(customer.status)}`}>
                            {customer.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          ${customer.premium.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(customer.joinDate).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'performance' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-blue-50 rounded-lg p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-blue-600">Avg Monthly Commission</p>
                      <p className="text-2xl font-bold text-blue-900">
                        ${Math.round(commissionTrend.reduce((sum, c) => sum + c.amount, 0) / commissionTrend.length).toLocaleString()}
                      </p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-blue-500" />
                  </div>
                </div>
                
                <div className="bg-green-50 rounded-lg p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-green-600">Customer Retention</p>
                      <p className="text-2xl font-bold text-green-900">94.2%</p>
                    </div>
                    <CheckCircle className="h-8 w-8 text-green-500" />
                  </div>
                </div>
                
                <div className="bg-purple-50 rounded-lg p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-purple-600">Avg Policy Value</p>
                      <p className="text-2xl font-bold text-purple-900">
                        ${Math.round(mockCustomers.reduce((sum, c) => sum + c.premium, 0) / mockCustomers.length).toLocaleString()}
                      </p>
                    </div>
                    <DollarSign className="h-8 w-8 text-purple-500" />
                  </div>
                </div>
              </div>

              {/* Commission Chart */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h4 className="text-lg font-medium text-gray-900 mb-4">Monthly Commission Trend</h4>
                <div className="grid grid-cols-6 gap-4">
                  {commissionTrend.map((item) => (
                    <div key={item.month} className="text-center">
                      <div className="text-xs text-gray-500 mb-2">{item.month}</div>
                      <div className="h-24 bg-gray-100 rounded relative flex items-end justify-center">
                        <div
                          className="w-8 bg-blue-500 rounded-t"
                          style={{ height: `${(item.amount / maxCommission) * 100}%` }}
                        ></div>
                      </div>
                      <div className="text-xs text-gray-700 mt-2">${(item.amount / 1000).toFixed(0)}K</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'activity' && (
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-6">Recent Activity</h3>
              <div className="flow-root">
                <ul className="-mb-8">
                  {mockActivity.map((activity, activityIdx) => {
                    const { icon: IconComponent, color, bg } = getActivityIcon(activity.type);
                    
                    return (
                      <li key={activity.id}>
                        <div className="relative pb-8">
                          {activityIdx !== mockActivity.length - 1 && (
                            <span className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200" />
                          )}
                          <div className="relative flex space-x-3">
                            <div>
                              <span className={`h-8 w-8 rounded-full ${bg} flex items-center justify-center ring-4 ring-white`}>
                                <IconComponent className={`h-4 w-4 ${color}`} />
                              </span>
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between">
                                <p className="text-sm font-medium text-gray-900">
                                  {activity.title}
                                </p>
                                <div className="text-right text-xs text-gray-500">
                                  <div className="flex items-center">
                                    <Clock className="h-3 w-3 mr-1" />
                                    {new Date(activity.timestamp).toLocaleDateString()}
                                  </div>
                                </div>
                              </div>
                              <p className="text-sm text-gray-600 mt-1">
                                {activity.description}
                              </p>
                              <div className="mt-2 text-xs text-gray-500">
                                <span className="font-medium text-gray-700">
                                  {activity.value}
                                </span>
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
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-end space-x-3">
        <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-200 flex items-center">
          <Edit className="h-4 w-4 mr-2" />
          Edit Broker
        </button>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 flex items-center">
          <Phone className="h-4 w-4 mr-2" />
          Contact Broker
        </button>
      </div>
    </div>
  );
}