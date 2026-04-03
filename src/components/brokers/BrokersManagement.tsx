import React, { useState } from 'react';
import { Search, Filter, Plus, Briefcase, Eye, Edit, Trash2, MapPin, Phone, Mail, DollarSign, Users, FileText, TrendingUp } from 'lucide-react';
import BrokerProfile from './BrokerProfile';
import AddBrokerModal from './AddBrokerModal';

// Mock brokers data
const mockBrokers = [
  {
    id: 'BRK-2025-10234',
    firstName: 'Michael',
    lastName: 'Thompson',
    email: 'michael.thompson@premiuminsurance.com',
    phone: '(555) 123-4567',
    agency: 'Premium Insurance Group',
    region: 'California',
    status: 'Active',
    licenseNumber: 'CA-INS-789456',
    licenseExpiry: '2025-12-31',
    dateJoined: '2022-03-15',
    customersHandled: 247,
    policiesManaged: 312,
    commissionYTD: 125000,
    commissionPercentage: 8.5,
    performanceTier: 'Platinum',
    avatar: null,
  },
  {
    id: 'BRK-2025-10235',
    firstName: 'Sarah',
    lastName: 'Williams',
    email: 'sarah.williams@coastalbrokers.com',
    phone: '(555) 234-5678',
    agency: 'Coastal Insurance Brokers',
    region: 'Florida',
    status: 'Active',
    licenseNumber: 'FL-INS-654321',
    licenseExpiry: '2026-06-30',
    dateJoined: '2021-08-22',
    customersHandled: 189,
    policiesManaged: 234,
    commissionYTD: 98500,
    commissionPercentage: 7.5,
    performanceTier: 'Gold',
    avatar: null,
  },
  {
    id: 'BRK-2025-10236',
    firstName: 'David',
    lastName: 'Rodriguez',
    email: 'david.rodriguez@texasinsure.com',
    phone: '(555) 345-6789',
    agency: 'Texas Insurance Solutions',
    region: 'Texas',
    status: 'Active',
    licenseNumber: 'TX-INS-987654',
    licenseExpiry: '2025-09-15',
    dateJoined: '2023-01-10',
    customersHandled: 156,
    policiesManaged: 198,
    commissionYTD: 76200,
    commissionPercentage: 8.0,
    performanceTier: 'Gold',
    avatar: null,
  },
  {
    id: 'BRK-2025-10237',
    firstName: 'Jennifer',
    lastName: 'Chen',
    email: 'jennifer.chen@northwestins.com',
    phone: '(555) 456-7890',
    agency: 'Northwest Insurance Partners',
    region: 'Washington',
    status: 'Pending',
    licenseNumber: 'WA-INS-456789',
    licenseExpiry: '2026-03-20',
    dateJoined: '2024-11-05',
    customersHandled: 23,
    policiesManaged: 31,
    commissionYTD: 12400,
    commissionPercentage: 7.0,
    performanceTier: 'Silver',
    avatar: null,
  },
  {
    id: 'BRK-2025-10238',
    firstName: 'Robert',
    lastName: 'Johnson',
    email: 'robert.johnson@midwestbrokers.com',
    phone: '(555) 567-8901',
    agency: 'Midwest Insurance Brokers',
    region: 'Illinois',
    status: 'Inactive',
    licenseNumber: 'IL-INS-123789',
    licenseExpiry: '2024-12-31',
    dateJoined: '2020-05-18',
    customersHandled: 89,
    policiesManaged: 112,
    commissionYTD: 0,
    commissionPercentage: 6.5,
    performanceTier: 'Bronze',
    avatar: null,
  },
  {
    id: 'BRK-2025-10239',
    firstName: 'Amanda',
    lastName: 'Davis',
    email: 'amanda.davis@eliteinsurance.com',
    phone: '(555) 678-9012',
    agency: 'Elite Insurance Advisors',
    region: 'New York',
    status: 'Active',
    licenseNumber: 'NY-INS-789123',
    licenseExpiry: '2025-11-30',
    dateJoined: '2021-12-03',
    customersHandled: 298,
    policiesManaged: 387,
    commissionYTD: 156800,
    commissionPercentage: 9.0,
    performanceTier: 'Platinum',
    avatar: null,
  },
];

const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case 'active':
      return 'bg-green-100 text-green-800';
    case 'pending':
      return 'bg-yellow-100 text-yellow-800';
    case 'inactive':
      return 'bg-gray-100 text-gray-800';
    case 'suspended':
      return 'bg-red-100 text-red-800';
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

export default function BrokersManagement() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [regionFilter, setRegionFilter] = useState('all');
  const [tierFilter, setTierFilter] = useState('all');
  const [selectedBroker, setSelectedBroker] = useState<any>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');

  const filteredBrokers = mockBrokers.filter((broker) => {
    const matchesSearch = 
      broker.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      broker.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      broker.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      broker.agency.toLowerCase().includes(searchQuery.toLowerCase()) ||
      broker.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || broker.status.toLowerCase() === statusFilter.toLowerCase();
    const matchesRegion = regionFilter === 'all' || broker.region === regionFilter;
    const matchesTier = tierFilter === 'all' || broker.performanceTier.toLowerCase() === tierFilter.toLowerCase();
    
    return matchesSearch && matchesStatus && matchesRegion && matchesTier;
  });

  // Get unique regions and tiers for filters
  const regions = [...new Set(mockBrokers.map(b => b.region))];
  const tiers = [...new Set(mockBrokers.map(b => b.performanceTier))];

  // Calculate summary stats
  const activeBrokers = mockBrokers.filter(b => b.status === 'Active').length;
  const totalCommission = mockBrokers.reduce((sum, b) => sum + b.commissionYTD, 0);
  const avgCustomersPerBroker = Math.round(mockBrokers.reduce((sum, b) => sum + b.customersHandled, 0) / mockBrokers.length);

  if (selectedBroker) {
    return (
      <BrokerProfile 
        broker={selectedBroker} 
        onBack={() => setSelectedBroker(null)} 
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Briefcase className="h-8 w-8 text-blue-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Brokers</h1>
              <p className="text-gray-600">Manage insurance brokers and their performance</p>
            </div>
          </div>
          <button 
            onClick={() => setShowAddModal(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 flex items-center"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add New Broker
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active Brokers</p>
              <p className="text-2xl font-bold text-gray-900">{activeBrokers}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Commission YTD</p>
              <p className="text-2xl font-bold text-gray-900">${(totalCommission / 1000).toFixed(0)}K</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <FileText className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Policies</p>
              <p className="text-2xl font-bold text-gray-900">{mockBrokers.reduce((sum, b) => sum + b.policiesManaged, 0)}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-orange-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Avg Customers/Broker</p>
              <p className="text-2xl font-bold text-gray-900">{avgCustomersPerBroker}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="flex-1 max-w-lg">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search brokers, agencies, broker IDs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-gray-400" />
              <select 
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="text-sm border border-gray-300 rounded-md px-3 py-2"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="pending">Pending</option>
                <option value="inactive">Inactive</option>
                <option value="suspended">Suspended</option>
              </select>
            </div>
            
            <select 
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value)}
              className="text-sm border border-gray-300 rounded-md px-3 py-2"
            >
              <option value="all">All Regions</option>
              {regions.map((region) => (
                <option key={region} value={region}>{region}</option>
              ))}
            </select>

            <select 
              value={tierFilter}
              onChange={(e) => setTierFilter(e.target.value)}
              className="text-sm border border-gray-300 rounded-md px-3 py-2"
            >
              <option value="all">All Tiers</option>
              {tiers.map((tier) => (
                <option key={tier} value={tier}>{tier}</option>
              ))}
            </select>

            <div className="flex rounded-md shadow-sm">
              <button
                onClick={() => setViewMode('table')}
                className={`px-3 py-2 text-sm font-medium border ${
                  viewMode === 'table' 
                    ? 'bg-blue-50 border-blue-200 text-blue-700' 
                    : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                } rounded-l-md`}
              >
                Table
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-2 text-sm font-medium border-t border-r border-b ${
                  viewMode === 'grid' 
                    ? 'bg-blue-50 border-blue-200 text-blue-700' 
                    : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                } rounded-r-md`}
              >
                Grid
              </button>
            </div>
          </div>
        </div>

        <div className="mt-4 text-sm text-gray-600">
          Showing {filteredBrokers.length} of {mockBrokers.length} brokers
        </div>
      </div>

      {/* Table View */}
      {viewMode === 'table' && (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-3 bg-gray-50 border-b border-gray-200">
            <div className="grid grid-cols-12 gap-4 text-xs font-medium text-gray-500 uppercase tracking-wide">
              <div className="col-span-2">Broker</div>
              <div className="col-span-2">Agency</div>
              <div className="col-span-1">Region</div>
              <div className="col-span-1">Status</div>
              <div className="col-span-1">Tier</div>
              <div className="col-span-1">Customers</div>
              <div className="col-span-1">Policies</div>
              <div className="col-span-2">Commission YTD</div>
              <div className="col-span-1">Actions</div>
            </div>
          </div>

          <div className="divide-y divide-gray-200">
            {filteredBrokers.map((broker) => (
              <div key={broker.id} className="px-6 py-4 hover:bg-gray-50 cursor-pointer" onClick={() => setSelectedBroker(broker)}>
                <div className="grid grid-cols-12 gap-4 items-center">
                  <div className="col-span-2">
                    <div className="flex items-center space-x-3">
                      <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                        <span className="text-sm font-medium text-blue-600">
                          {broker.firstName[0]}{broker.lastName[0]}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{broker.firstName} {broker.lastName}</p>
                        <p className="text-xs text-gray-500">{broker.id}</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-span-2">
                    <p className="text-sm text-gray-900">{broker.agency}</p>
                    <p className="text-xs text-gray-500">{broker.email}</p>
                  </div>
                  <div className="col-span-1">
                    <span className="text-sm text-gray-900">{broker.region}</span>
                  </div>
                  <div className="col-span-1">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(broker.status)}`}>
                      {broker.status}
                    </span>
                  </div>
                  <div className="col-span-1">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getTierColor(broker.performanceTier)}`}>
                      {broker.performanceTier}
                    </span>
                  </div>
                  <div className="col-span-1 text-sm font-medium text-gray-900">
                    {broker.customersHandled}
                  </div>
                  <div className="col-span-1 text-sm font-medium text-gray-900">
                    {broker.policiesManaged}
                  </div>
                  <div className="col-span-2 text-sm font-medium text-gray-900">
                    ${broker.commissionYTD.toLocaleString()}
                  </div>
                  <div className="col-span-1 flex items-center space-x-2">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedBroker(broker);
                      }}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    <button className="text-gray-600 hover:text-gray-800">
                      <Edit className="h-4 w-4" />
                    </button>
                    <button className="text-red-600 hover:text-red-800">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Grid View */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredBrokers.map((broker) => (
            <div key={broker.id} className="bg-white rounded-lg shadow border border-gray-200 hover:shadow-md transition-shadow cursor-pointer" onClick={() => setSelectedBroker(broker)}>
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                      <span className="text-lg font-medium text-blue-600">
                        {broker.firstName[0]}{broker.lastName[0]}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-lg font-medium text-gray-900">{broker.firstName} {broker.lastName}</h3>
                      <p className="text-sm text-gray-500">{broker.id}</p>
                    </div>
                  </div>
                  <div className="flex space-x-1">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(broker.status)}`}>
                      {broker.status}
                    </span>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTierColor(broker.performanceTier)}`}>
                      {broker.performanceTier}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center text-sm">
                    <Briefcase className="h-4 w-4 text-gray-400 mr-2" />
                    <span className="text-gray-900">{broker.agency}</span>
                  </div>
                  
                  <div className="flex items-center text-sm">
                    <MapPin className="h-4 w-4 text-gray-400 mr-2" />
                    <span className="text-gray-600">{broker.region}</span>
                  </div>
                  
                  <div className="flex items-center text-sm">
                    <Mail className="h-4 w-4 text-gray-400 mr-2" />
                    <span className="text-gray-600">{broker.email}</span>
                  </div>

                  <div className="flex items-center text-sm">
                    <Phone className="h-4 w-4 text-gray-400 mr-2" />
                    <span className="text-gray-600">{broker.phone}</span>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
                  <div className="text-center">
                    <p className="text-lg font-bold text-gray-900">{broker.customersHandled}</p>
                    <p className="text-xs text-gray-500">Customers</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-gray-900">{broker.policiesManaged}</p>
                    <p className="text-xs text-gray-500">Policies</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-green-600">${(broker.commissionYTD / 1000).toFixed(0)}K</p>
                    <p className="text-xs text-gray-500">Commission</p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="text-xs text-gray-500">
                    Joined {new Date(broker.dateJoined).toLocaleDateString()}
                  </div>
                  <div className="flex space-x-2">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedBroker(broker);
                      }}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    <button 
                      onClick={(e) => e.stopPropagation()}
                      className="text-gray-600 hover:text-gray-800"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {filteredBrokers.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <Briefcase className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Brokers Found</h3>
          <p className="text-gray-500">No brokers match your current search and filter criteria.</p>
        </div>
      )}

      {/* Add Broker Modal */}
      <AddBrokerModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onBrokerAdded={() => {
          // Refresh brokers data
          console.log('Broker added successfully');
        }}
      />
    </div>
  );
}