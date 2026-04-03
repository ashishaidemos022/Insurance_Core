import React from 'react';
import { Car, Home, Building, Calendar, DollarSign, AlertCircle, Shield } from 'lucide-react';
import { useCustomerData } from '../../hooks/useSupabaseData';

const getTypeIcon = (type: string) => {
  if (type.toLowerCase().includes('auto')) return Car;
  if (type.toLowerCase().includes('home')) return Home;
  if (type.toLowerCase().includes('rent')) return Building;
  if (type.toLowerCase().includes('commercial')) return Building;
  if (type.toLowerCase().includes('life')) return Shield;
  if (type.toLowerCase().includes('pet')) return Shield;
  if (type.toLowerCase().includes('motorcycle')) return Car;
  if (type.toLowerCase().includes('umbrella')) return Shield;
  return Home;
};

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

export default function CustomerPolicies({ customerId }: { customerId: string }) {
  const { policies } = useCustomerData(customerId);
  const { data: customerPolicies, loading } = policies;

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium text-gray-900">Active Policies</h3>
        </div>
        <div className="animate-pulse space-y-6">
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
        <h3 className="text-lg font-medium text-gray-900">Active Policies</h3>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700">
          Add Policy
        </button>
      </div>

      <div className="grid gap-6">
        {customerPolicies.map((policy: any) => {
          const IconComponent = getTypeIcon(policy.type);
          const agentName = policy.app_users?.name || 'Unassigned';
          
          return (
          <div key={policy.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-4">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <IconComponent className="h-6 w-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-3">
                    <h4 className="text-lg font-medium text-gray-900">{policy.type}</h4>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(policy.status)}`}>
                      {policy.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mb-2">Policy #{policy.policy_number}</p>
                  <p className="text-sm text-gray-700 mb-3">
                    {policy.product}
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center text-sm">
                      <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                      <div>
                        <span className="text-gray-600">Effective: </span>
                        <span className="font-medium">{new Date(policy.effective_date).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="flex items-center text-sm">
                      <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                      <div>
                        <span className="text-gray-600">Expires: </span>
                        <span className="font-medium">{new Date(policy.expiration_date).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="flex items-center text-sm">
                      <DollarSign className="h-4 w-4 text-gray-400 mr-2" />
                      <div>
                        <span className="text-gray-600">Premium: </span>
                        <span className="font-medium">${policy.premium}/year</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 text-sm">
                    <span className="text-gray-600">Coverage: </span>
                    <span className="font-medium">{policy.coverage}</span>
                  </div>

                  <div className="mt-2 text-sm">
                    <span className="text-gray-600">Agent: </span>
                    <span className="font-medium">{agentName}</span>
                  </div>
                </div>
              </div>

              <div className="flex space-x-2">
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                  View Details
                </button>
                <button className="text-gray-600 hover:text-gray-800 text-sm font-medium">
                  Download
                </button>
              </div>
            </div>

            {(policy.status === 'Renewal Pending' || policy.status === 'Expired') && (
              <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-md flex items-center">
                <AlertCircle className="h-4 w-4 text-yellow-600 mr-2" />
                <span className="text-sm text-yellow-800">
                  {policy.status === 'Expired' 
                    ? 'This policy has expired. Please contact customer to discuss renewal options.'
                    : 'This policy is due for renewal. Please contact customer to discuss renewal options.'
                  }
                </span>
              </div>
            )}
          </div>
          );
        })}
      </div>

      {customerPolicies.length === 0 && (
        <div className="text-center py-12">
          <Shield className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Policies Found</h3>
          <p className="text-gray-500">This customer has no active policies.</p>
        </div>
      )}
    </div>
  );
}