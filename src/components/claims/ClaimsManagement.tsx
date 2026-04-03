import React, { useState } from 'react';
import ClaimFilingModal from './ClaimFilingModal';
import { useClaims } from '../../hooks/useSupabaseData';
import { Search, Filter, Plus, AlertTriangle, Clock, DollarSign, User, Eye, Edit, MapPin, Calendar } from 'lucide-react';

const getStatusColor = (status: string) => {
  if (status.includes('Investigation') || status.includes('Review')) return 'bg-blue-100 text-blue-800';
  if (status.includes('FNOL') || status.includes('Pending')) return 'bg-yellow-100 text-yellow-800';
  if (status.includes('Paid')) return 'bg-green-100 text-green-800';
  if (status.includes('Denied')) return 'bg-red-100 text-red-800';
  return 'bg-gray-100 text-gray-800';
};

const getPriorityColor = (priority: string) => {
  switch (priority.toLowerCase()) {
    case 'urgent':
      return 'bg-red-100 text-red-800 border-red-200';
    case 'high':
      return 'bg-orange-100 text-orange-800 border-orange-200';
    case 'medium':
      return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'low':
      return 'bg-green-100 text-green-800 border-green-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

export default function ClaimsManagement() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');
  const [showClaimModal, setShowClaimModal] = useState(false);
  const { data: claims, loading } = useClaims();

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

  const filteredClaims = claims.filter((claim: any) => {
    const customerName = claim.customers ? `${claim.customers.first_name} ${claim.customers.last_name}` : '';
    const matchesSearch = customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         claim.claim_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         claim.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || claim.status.toLowerCase().includes(statusFilter.toLowerCase());
    const matchesPriority = priorityFilter === 'all' || claim.priority.toLowerCase() === priorityFilter.toLowerCase();
    
    return matchesSearch && matchesStatus && matchesPriority;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Claims Management</h1>
          <button 
            onClick={() => setShowClaimModal(true)}
            className="bg-orange-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-orange-700 flex items-center"
          >
            <Plus className="h-4 w-4 mr-2" />
            File New Claim (FNOL)
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Open Claims</p>
              <p className="text-2xl font-bold text-gray-900">{claims.filter((c: any) => !c.status?.includes('Closed')).length}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-red-100 rounded-lg">
              <Clock className="h-6 w-6 text-red-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Urgent Claims</p>
              <p className="text-2xl font-bold text-gray-900">{claims.filter((c: any) => c.priority === 'Urgent').length}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Paid This Month</p>
              <p className="text-2xl font-bold text-gray-900">${(claims.filter((c: any) => c.status?.includes('Paid')).reduce((sum: number, c: any) => sum + (c.claim_amount || 0), 0) / 1000000).toFixed(1)}M</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <User className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">My Queue</p>
              <p className="text-2xl font-bold text-gray-900">{Math.floor(claims.length * 0.3)}</p>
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
                placeholder="Search claims, customers, claim numbers..."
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
                <option value="fnol">FNOL Received</option>
                <option value="investigation">Under Investigation</option>
                <option value="review">Pending Review</option>
                <option value="paid">Closed - Paid</option>
                <option value="denied">Closed - Denied</option>
              </select>
            </div>
            
            <select 
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="text-sm border border-gray-300 rounded-md px-3 py-2"
            >
              <option value="all">All Priority</option>
              <option value="urgent">Urgent</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>

        <div className="mt-4 text-sm text-gray-600">
          Showing {filteredClaims.length} of {claims.length} claims
        </div>
      </div>

      {/* Claims List */}
      <div className="space-y-4">
        {filteredClaims.map((claim: any) => {
          const customerName = claim.customers ? `${claim.customers.first_name} ${claim.customers.last_name}` : 'Unknown Customer';
          const policyNumber = claim.policies?.policy_number || 'Unknown Policy';
          const adjusterName = claim.app_users?.name || 'Unassigned';
          
          return (
          <div key={claim.id} className="bg-white rounded-lg shadow border border-gray-200 hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <AlertTriangle className="h-6 w-6 text-orange-600" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-medium text-gray-900">{claim.type}</h3>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getPriorityColor(claim.priority)}`}>
                        {claim.priority}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 mb-1">Claim #{claim.claim_number}</p>
                    <p className="text-sm text-gray-700">{claim.description}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(claim.status)}`}>
                    {claim.status}
                  </span>
                  <div className="flex space-x-2">
                    <button className="text-blue-600 hover:text-blue-800">
                      <Eye className="h-5 w-5" />
                    </button>
                    <button className="text-gray-600 hover:text-gray-800">
                      <Edit className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <div className="flex items-center text-sm">
                  <User className="h-4 w-4 text-gray-400 mr-2" />
                  <div>
                    <span className="text-gray-600">Customer: </span>
                    <span className="font-medium text-blue-600 hover:text-blue-800 cursor-pointer">{customerName}</span>
                  </div>
                </div>
                
                <div className="flex items-center text-sm">
                  <User className="h-4 w-4 text-gray-400 mr-2" />
                  <div>
                    <span className="text-gray-600">Adjuster: </span>
                    <span className="font-medium">{adjusterName}</span>
                  </div>
                </div>
                
                <div className="flex items-center text-sm">
                  <DollarSign className="h-4 w-4 text-gray-400 mr-2" />
                  <div>
                    <span className="text-gray-600">Claim Amount: </span>
                    <span className="font-medium">${claim.claim_amount?.toLocaleString() || '0'}</span>
                  </div>
                </div>
                
                <div className="flex items-center text-sm">
                  <DollarSign className="h-4 w-4 text-gray-400 mr-2" />
                  <div>
                    <span className="text-gray-600">Reserve: </span>
                    <span className="font-medium">${claim.reserve_amount?.toLocaleString() || '0'}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                  <div>
                    <span>Incident: </span>
                    <span className="font-medium">{new Date(claim.incident_date).toLocaleDateString()}</span>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-2 text-gray-400" />
                  <div>
                    <span>Reported: </span>
                    <span className="font-medium">{new Date(claim.report_date).toLocaleDateString()}</span>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                  <span className="font-medium">{claim.location}</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200 flex items-center justify-between">
                <div className="text-xs text-gray-500">
                  Last activity: {new Date(claim.last_activity).toLocaleString()}
                </div>
                <div className="flex space-x-2">
                  <button className="bg-blue-600 text-white px-3 py-1 rounded text-xs hover:bg-blue-700">
                    Assign to Me
                  </button>
                  <button className="bg-gray-100 text-gray-700 px-3 py-1 rounded text-xs hover:bg-gray-200">
                    Add Note
                  </button>
                  <button className="bg-gray-100 text-gray-700 px-3 py-1 rounded text-xs hover:bg-gray-200">
                    View Timeline
                  </button>
                </div>
              </div>
            </div>
          </div>
          );
        })}
      </div>

      {filteredClaims.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <AlertTriangle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Claims Found</h3>
          <p className="text-gray-500">No claims match your current search and filter criteria.</p>
        </div>
      )}

      {/* Claim Filing Modal */}
      <ClaimFilingModal
        isOpen={showClaimModal}
        onClose={() => setShowClaimModal(false)}
        onClaimFiled={() => {
          // Refresh claims data
          window.location.reload();
        }}
      />
    </div>
  );
}