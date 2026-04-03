import React, { useState } from 'react';
import { Users, Plus, Edit, Trash2, Upload, Calendar, Phone, Mail, MapPin, FileText, Shield, Eye, ChevronDown, ChevronRight } from 'lucide-react';
import { useCustomerData } from '../../hooks/useSupabaseData';

const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case 'active':
      return 'bg-green-100 text-green-800';
    case 'pending':
      return 'bg-yellow-100 text-yellow-800';
    case 'terminated':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const getVerificationColor = (status: string) => {
  switch (status.toLowerCase()) {
    case 'verified':
      return 'bg-green-100 text-green-800';
    case 'pending':
      return 'bg-yellow-100 text-yellow-800';
    case 'rejected':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const getRelationshipIcon = (relationship: string) => {
  switch (relationship.toLowerCase()) {
    case 'spouse':
      return '💑';
    case 'child':
      return '👶';
    case 'parent':
      return '👴';
    case 'domestic partner':
      return '💑';
    default:
      return '👤';
  }
};

const calculateAge = (dateOfBirth: string) => {
  const today = new Date();
  const birthDate = new Date(dateOfBirth);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  
  return age;
};

export default function CustomerDependents({ customerId }: { customerId: string }) {
  const [expandedDependent, setExpandedDependent] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const { dependents } = useCustomerData(customerId);
  const { data: customerDependents, loading, error } = dependents;

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium text-gray-900">Dependents</h3>
        </div>
        <div className="animate-pulse space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium text-gray-900">Dependents</h3>
        </div>
        <div className="text-center py-12 bg-white border border-gray-200 rounded-lg">
          <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Error Loading Dependents</h3>
          <p className="text-gray-500">{error}</p>
        </div>
      </div>
    );
  }

  const toggleExpanded = (dependentId: string) => {
    setExpandedDependent(expandedDependent === dependentId ? null : dependentId);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <h3 className="text-lg font-medium text-gray-900">Dependents</h3>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            {customerDependents.length} dependents
          </span>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 flex items-center"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Dependent
        </button>
      </div>

      {customerDependents.length === 0 ? (
        <div className="text-center py-12 bg-white border border-gray-200 rounded-lg">
          <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Dependents Found</h3>
          <p className="text-gray-500 mb-4">This customer has no dependents on file.</p>
          <button 
            onClick={() => setShowAddModal(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700"
          >
            Add First Dependent
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {customerDependents.map((dependent) => {
            const isExpanded = expandedDependent === dependent.id;
            const age = calculateAge(dependent.date_of_birth);
            
            return (
              <div key={dependent.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                {/* Main dependent row */}
                <div 
                  className="p-6 cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => toggleExpanded(dependent.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="text-2xl">{getRelationshipIcon(dependent.relationship)}</div>
                      <div>
                        <div className="flex items-center space-x-3">
                          <h4 className="text-lg font-medium text-gray-900">
                            {dependent.first_name} {dependent.middle_name} {dependent.last_name}
                          </h4>
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(dependent.eligibility_status)}`}>
                            {dependent.eligibility_status}
                          </span>
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getVerificationColor(dependent.verification_status)}`}>
                            {dependent.verification_status}
                          </span>
                        </div>
                        <p className="text-sm text-gray-500 mt-1">
                          {dependent.relationship} • {age} years old • ID: {dependent.dependent_id}
                        </p>
                        <p className="text-sm text-gray-600 mt-1">
                          {dependent.coverage_type} • {dependent.benefit_tier}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <div className="text-right text-sm text-gray-500">
                        <div>Added {new Date(dependent.added_on).toLocaleDateString()}</div>
                        <div>by {dependent.added_by}</div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            // Edit functionality would go here
                          }}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            // Remove functionality would go here
                          }}
                          className="text-red-600 hover:text-red-800"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                        {isExpanded ? (
                          <ChevronDown className="h-5 w-5 text-gray-400" />
                        ) : (
                          <ChevronRight className="h-5 w-5 text-gray-400" />
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Expanded details */}
                {isExpanded && (
                  <div className="border-t border-gray-200 bg-gray-50 p-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Basic Information */}
                      <div className="bg-white rounded-lg p-4 border border-gray-200">
                        <h5 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
                          <Users className="h-4 w-4 mr-2" />
                          Basic Information
                        </h5>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Full Name:</span>
                            <span className="font-medium">{dependent.first_name} {dependent.middle_name} {dependent.last_name}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Relationship:</span>
                            <span className="font-medium">{dependent.relationship}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Date of Birth:</span>
                            <span className="font-medium">{new Date(dependent.date_of_birth).toLocaleDateString()} ({age} years old)</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Gender:</span>
                            <span className="font-medium">{dependent.gender}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Dependent ID:</span>
                            <span className="font-medium font-mono text-xs">{dependent.dependent_id}</span>
                          </div>
                        </div>
                      </div>

                      {/* Coverage Details */}
                      <div className="bg-white rounded-lg p-4 border border-gray-200">
                        <h5 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
                          <Shield className="h-4 w-4 mr-2" />
                          Coverage Details
                        </h5>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Policy IDs:</span>
                            <span className="font-medium">{Array.isArray(dependent.policy_ids) ? dependent.policy_ids.join(', ') : 'None'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Coverage Type:</span>
                            <span className="font-medium">{dependent.coverage_type}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Coverage Period:</span>
                            <span className="font-medium">
                              {new Date(dependent.coverage_start_date).toLocaleDateString()} - {new Date(dependent.coverage_end_date).toLocaleDateString()}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Benefit Tier:</span>
                            <span className="font-medium">{dependent.benefit_tier}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Vehicle:</span>
                            <span className="font-medium">{dependent.vehicle_attached}</span>
                          </div>
                        </div>
                      </div>

                      {/* Contact Information */}
                      <div className="bg-white rounded-lg p-4 border border-gray-200">
                        <h5 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
                          <Phone className="h-4 w-4 mr-2" />
                          Contact & Identification
                        </h5>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Address:</span>
                            <span className="font-medium">{dependent.address}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Phone:</span>
                            <span className="font-medium">{dependent.phone}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Email:</span>
                            <span className="font-medium">{dependent.email}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">SSN:</span>
                            <span className="font-medium font-mono">{dependent.ssn_masked}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Member ID:</span>
                            <span className="font-medium font-mono text-xs">{dependent.member_id}</span>
                          </div>
                        </div>
                      </div>

                      {/* Administrative Info */}
                      <div className="bg-white rounded-lg p-4 border border-gray-200">
                        <h5 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
                          <FileText className="h-4 w-4 mr-2" />
                          Administrative Details
                        </h5>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Added On:</span>
                            <span className="font-medium">{new Date(dependent.added_on).toLocaleDateString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Added By:</span>
                            <span className="font-medium">{dependent.added_by}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Verification:</span>
                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getVerificationColor(dependent.verification_status)}`}>
                              {dependent.verification_status}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Claims Filed:</span>
                            <span className="font-medium">{dependent.claims_count}</span>
                          </div>
                          <div className="mt-3">
                            <span className="text-gray-600">Notes:</span>
                            <p className="font-medium mt-1">{dependent.notes}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Action buttons in expanded view */}
                    <div className="mt-6 flex items-center justify-between pt-4 border-t border-gray-200">
                      <div className="flex space-x-3">
                        <button className="bg-blue-600 text-white px-3 py-1 rounded text-xs hover:bg-blue-700 flex items-center">
                          <Eye className="h-3 w-3 mr-1" />
                          View Claims
                        </button>
                        <button className="bg-green-600 text-white px-3 py-1 rounded text-xs hover:bg-green-700 flex items-center">
                          <Upload className="h-3 w-3 mr-1" />
                          Upload Proof
                        </button>
                      </div>
                      <div className="text-xs text-gray-500">
                        Last updated: {new Date(dependent.updated_at || dependent.added_on).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Add Dependent Modal Placeholder */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center">
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={() => setShowAddModal(false)}></div>
            <div className="inline-block align-bottom bg-white rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full sm:p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Users className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900">Add New Dependent</h3>
                </div>
                <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-gray-600">
                  <Plus className="h-6 w-6 rotate-45" />
                </button>
              </div>
              
              <div className="text-center py-8">
                <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h4 className="text-lg font-medium text-gray-900 mb-2">Add Dependent Form</h4>
                <p className="text-gray-500 mb-4">
                  The add dependent form would be implemented here with all the fields mentioned in the requirements.
                </p>
                <button 
                  onClick={() => setShowAddModal(false)}
                  className="bg-gray-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-700"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}