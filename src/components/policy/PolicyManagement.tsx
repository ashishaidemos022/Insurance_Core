import React, { useState } from 'react';
import { usePolicies } from '../../hooks/useSupabaseData';
import { Search, Filter, Plus, FileText, Calendar, DollarSign, User, Eye, Edit, MoreHorizontal } from 'lucide-react';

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

export default function PolicyManagement() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const { data: policies, loading } = usePolicies();

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="animate-pulse">
            <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
        </div>
      </div>
    );
  }

  const filteredPolicies = policies.filter((policy: any) => {
    const customerName = policy.customers ? `${policy.customers.first_name} ${policy.customers.last_name}` : '';
    const matchesSearch = customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         policy.policy_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         policy.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || policy.status.toLowerCase() === statusFilter.toLowerCase();
    const matchesType = typeFilter === 'all' || policy.type.toLowerCase().includes(typeFilter.toLowerCase());
    
    return matchesSearch && matchesStatus && matchesType;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Policy Management</h1>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 flex items-center">
            <Plus className="h-4 w-4 mr-2" />
            Create Policy
          </button>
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
                placeholder="Search policies, customers, policy numbers..."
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
                <option value="renewal pending">Renewal Pending</option>
                <option value="expired">Expired</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
            
            <select 
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="text-sm border border-gray-300 rounded-md px-3 py-2"
            >
              <option value="all">All Types</option>
              <option value="auto">Auto</option>
              <option value="home">Homeowners</option>
              <option value="renters">Renters</option>
              <option value="commercial">Commercial</option>
            </select>

            <div className="flex rounded-md shadow-sm">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-2 text-sm font-medium border ${
                  viewMode === 'grid' 
                    ? 'bg-blue-50 border-blue-200 text-blue-700' 
                    : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                } rounded-l-md`}
              >
                Grid
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`px-3 py-2 text-sm font-medium border-t border-r border-b ${
                  viewMode === 'table' 
                    ? 'bg-blue-50 border-blue-200 text-blue-700' 
                    : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                } rounded-r-md`}
              >
                Table
              </button>
            </div>
          </div>
        </div>

        <div className="mt-4 text-sm text-gray-600">
          Showing {filteredPolicies.length} of {policies.length} policies
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredPolicies.map((policy: any) => {
            const customerName = policy.customers ? `${policy.customers.first_name} ${policy.customers.last_name}` : 'Unknown Customer';
            const agentName = policy.app_users?.name || 'Unassigned';
            
            return (
            <div key={policy.id} className="bg-white rounded-lg shadow border border-gray-200 hover:shadow-md transition-shadow">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <FileText className="h-6 w-6 text-blue-600" />
                    <div>
                      <h3 className="text-lg font-medium text-gray-900">{policy.type}</h3>
                      <p className="text-sm text-gray-500">{policy.policy_number}</p>
                    </div>
                  </div>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(policy.status)}`}>
                    {policy.status}
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center text-sm">
                    <User className="h-4 w-4 text-gray-400 mr-2" />
                    <span className="text-gray-900 font-medium">{customerName}</span>
                  </div>
                  
                  <div className="flex items-center text-sm">
                    <DollarSign className="h-4 w-4 text-gray-400 mr-2" />
                    <span className="text-gray-600">${policy.premium}/year</span>
                  </div>
                  
                  <div className="flex items-center text-sm">
                    <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                    <span className="text-gray-600">
                      {new Date(policy.effective_date).toLocaleDateString()} - {new Date(policy.expiration_date).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="text-sm">
                    <span className="text-gray-600">Coverage: </span>
                    <span className="font-medium">{policy.coverage}</span>
                  </div>

                  <div className="text-sm">
                    <span className="text-gray-600">Product: </span>
                    <span className="text-gray-900">{policy.product}</span>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="text-xs text-gray-500">
                    Agent: {agentName}
                  </div>
                  <div className="flex space-x-2">
                    <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                      <Eye className="h-4 w-4" />
                    </button>
                    <button className="text-gray-600 hover:text-gray-800 text-sm font-medium">
                      <Edit className="h-4 w-4" />
                    </button>
                    <button className="text-gray-600 hover:text-gray-800 text-sm font-medium">
                      <MoreHorizontal className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
            );
          })}
        </div>
      )}

      {/* Table View */}
      {viewMode === 'table' && (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-3 bg-gray-50 border-b border-gray-200">
            <div className="grid grid-cols-12 gap-4 text-xs font-medium text-gray-500 uppercase tracking-wide">
              <div className="col-span-2">Policy</div>
              <div className="col-span-2">Customer</div>
              <div className="col-span-1">Type</div>
              <div className="col-span-1">Status</div>
              <div className="col-span-2">Dates</div>
              <div className="col-span-1">Premium</div>
              <div className="col-span-2">Agent</div>
              <div className="col-span-1">Actions</div>
            </div>
          </div>

          <div className="divide-y divide-gray-200">
            {filteredPolicies.map((policy: any) => {
              const customerName = policy.customers ? `${policy.customers.first_name} ${policy.customers.last_name}` : 'Unknown Customer';
              const customerEmail = policy.customers?.email || '';
              const agentName = policy.app_users?.name || 'Unassigned';
              
              return (
              <div key={policy.id} className="px-6 py-4 hover:bg-gray-50">
                <div className="grid grid-cols-12 gap-4 items-center">
                  <div className="col-span-2">
                    <p className="text-sm font-medium text-gray-900">{policy.policy_number}</p>
                    <p className="text-xs text-gray-500">{policy.id}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-sm font-medium text-gray-900">{customerName}</p>
                    <p className="text-xs text-gray-500">{customerEmail}</p>
                  </div>
                  <div className="col-span-1">
                    <span className="text-sm text-gray-900">{policy.type}</span>
                  </div>
                  <div className="col-span-1">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(policy.status)}`}>
                      {policy.status}
                    </span>
                  </div>
                  <div className="col-span-2 text-sm text-gray-600">
                    <div>{new Date(policy.effective_date).toLocaleDateString()}</div>
                    <div className="text-xs">to {new Date(policy.expiration_date).toLocaleDateString()}</div>
                  </div>
                  <div className="col-span-1 text-sm font-medium text-gray-900">
                    ${policy.premium}
                  </div>
                  <div className="col-span-2 text-sm text-gray-600">
                    {agentName}
                  </div>
                  <div className="col-span-1 flex items-center space-x-2">
                    <button className="text-blue-600 hover:text-blue-800">
                      <Eye className="h-4 w-4" />
                    </button>
                    <button className="text-gray-600 hover:text-gray-800">
                      <Edit className="h-4 w-4" />
                    </button>
                    <button className="text-gray-600 hover:text-gray-800">
                      <MoreHorizontal className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
              );
            })}
          </div>
        </div>
      )}

      {filteredPolicies.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Policies Found</h3>
          <p className="text-gray-500">No policies match your current search and filter criteria.</p>
        </div>
      )}
    </div>
  );
}