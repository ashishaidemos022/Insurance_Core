import React, { useState } from 'react';
import ClaimFilingModal from '../claims/ClaimFilingModal';
import { AlertTriangle, Clock, DollarSign, User, Calendar, MapPin, FileText, Eye } from 'lucide-react';
import { useCustomerData } from '../../hooks/useSupabaseData';

const getStatusColor = (status: string) => {
  if (status.includes('Open') || status.includes('Investigation')) return 'bg-blue-100 text-blue-800';
  if (status.includes('Pending')) return 'bg-yellow-100 text-yellow-800';
  if (status.includes('Paid')) return 'bg-green-100 text-green-800';
  if (status.includes('Denied')) return 'bg-red-100 text-red-800';
  if (status.includes('FNOL')) return 'bg-blue-100 text-blue-800';
  return 'bg-gray-100 text-gray-800';
};

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'urgent': return 'bg-red-100 text-red-800';
    case 'high': return 'bg-red-100 text-red-800';
    case 'medium': return 'bg-yellow-100 text-yellow-800';
    case 'low': return 'bg-green-100 text-green-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

export default function CustomerClaims({ customerId }: { customerId: string }) {
  const [selectedClaim, setSelectedClaim] = useState<string | null>(null);
  const [showClaimModal, setShowClaimModal] = useState(false);
  const { claims } = useCustomerData(customerId);
  const { data: customerClaims, loading } = claims;

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium text-gray-900">Claims History</h3>
        </div>
        <div className="animate-pulse space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="border border-gray-200 rounded-lg p-6">
              <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium text-gray-900">Claims History</h3>
        <button 
          onClick={() => setShowClaimModal(true)}
          className="bg-orange-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-orange-700"
        >
          File New Claim
        </button>
      </div>

      <div className="space-y-4">
        {customerClaims.map((claim: any) => {
          const adjusterName = claim.app_users?.name || 'Unassigned';
          const policyNumber = claim.policies?.policy_number || 'Unknown Policy';
          
          return (
          <div key={claim.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-4">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <AlertTriangle className="h-6 w-6 text-orange-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h4 className="text-lg font-medium text-gray-900">{claim.type}</h4>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(claim.status)}`}>
                      {claim.status}
                    </span>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(claim.priority)}`}>
                      {claim.priority} priority
                    </span>
                  </div>
                  
                  <p className="text-sm text-gray-500 mb-2">Claim #{claim.claim_number}</p>
                  <p className="text-sm text-gray-700 mb-3">{claim.description}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="flex items-center text-sm">
                      <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                      <div>
                        <span className="text-gray-600">Incident: </span>
                        <span className="font-medium">{new Date(claim.incident_date).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="flex items-center text-sm">
                      <Clock className="h-4 w-4 text-gray-400 mr-2" />
                      <div>
                        <span className="text-gray-600">Reported: </span>
                        <span className="font-medium">{new Date(claim.report_date).toLocaleDateString()}</span>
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
                    <div className="flex items-center text-sm">
                      <FileText className="h-4 w-4 text-gray-400 mr-2" />
                      <div>
                        <span className="text-gray-600">Policy: </span>
                        <span className="font-medium">{policyNumber}</span>
                      </div>
                    </div>
                  </div>

                  {claim.location && (
                    <div className="mt-3 flex items-center text-sm">
                      <MapPin className="h-4 w-4 text-gray-400 mr-2" />
                      <span className="text-gray-600">{claim.location}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex space-x-2">
                <button 
                  onClick={() => setSelectedClaim(claim.id)}
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center"
                >
                  <Eye className="h-4 w-4 mr-1" />
                  View Details
                </button>
              </div>
            </div>
          </div>
          );
        })}
      </div>

      {customerClaims.length === 0 && (
        <div className="text-center py-12">
          <AlertTriangle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Claims Found</h3>
          <p className="text-gray-500">This customer has not filed any claims yet.</p>
        </div>
      )}

      {/* Claim Filing Modal */}
      <ClaimFilingModal
        isOpen={showClaimModal}
        onClose={() => setShowClaimModal(false)}
        customerId={customerId}
        onClaimFiled={() => {
          // Refresh customer claims data
          window.location.reload();
        }}
      />
    </div>
  );
}