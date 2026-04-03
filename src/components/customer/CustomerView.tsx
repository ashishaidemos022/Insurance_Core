import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useCustomers } from '../../hooks/useSupabaseData';
import { User, Users, Phone, Mail, MapPin, Calendar, FileText, AlertTriangle, CreditCard, Folder } from 'lucide-react';
import CustomerHeader from './CustomerHeader';
import CustomerPolicies from './CustomerPolicies';
import CustomerClaims from './CustomerClaims';
import CustomerBilling from './CustomerBilling';
import CustomerDependents from './CustomerDependents';
import CustomerDocuments from './CustomerDocuments';
import CustomerInteractions from './CustomerInteractions';

const tabs = [
  { id: 'policies', name: 'Policies', icon: FileText },
  { id: 'claims', name: 'Claims', icon: AlertTriangle },
  { id: 'billing', name: 'Billing', icon: CreditCard },
  { id: 'dependents', name: 'Dependents', icon: Users },
  { id: 'documents', name: 'Documents', icon: Folder },
  { id: 'interactions', name: 'Interactions', icon: User },
];

export default function CustomerView() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('policies');
  const { data: customers, loading } = useCustomers();

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="animate-pulse">
            <div className="bg-gray-200 h-32"></div>
            <div className="p-6">
              <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Get the first customer for demo purposes, or find by ID if provided
  const customer = id 
    ? customers.find((c: any) => c.customer_id === id)
    : customers[0];

  if (!customer) {
    return (
      <div className="text-center py-12">
        <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">Customer Not Found</h3>
        <p className="text-gray-500">The requested customer could not be found.</p>
      </div>
    );
  }

  // Transform customer data to match expected format
  const transformedCustomer = {
    id: customer.customer_id,
    name: `${customer.first_name} ${customer.last_name}`,
    email: customer.email,
    phone: customer.phone_number || 'N/A',
    address: [customer.address_line1, customer.address_line2, customer.city, customer.state, customer.postal_code]
      .filter(Boolean)
      .join(', ') || 'N/A',
    dateOfBirth: '1985-06-15', // This would need to be added to the schema
    customerSince: customer.created_at?.split('T')[0] || 'N/A',
    status: 'Active', // This would need to be added to the schema
    riskScore: 'Low', // This would need to be calculated
    totalPremium: 4850, // This would need to be calculated from policies
    avatar: null,
  };

  return (
    <div className="space-y-6">
      {/* Customer Header */}
      <CustomerHeader customer={transformedCustomer} />

      {/* Navigation Tabs */}
      <div className="bg-white rounded-lg shadow">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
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
        <div className="p-6">
          {activeTab === 'policies' && <CustomerPolicies customerId={transformedCustomer.id} />}
          {activeTab === 'claims' && <CustomerClaims customerId={transformedCustomer.id} />}
          {activeTab === 'billing' && <CustomerBilling customerId={transformedCustomer.id} />}
          {activeTab === 'dependents' && <CustomerDependents customerId={transformedCustomer.id} />}
          {activeTab === 'documents' && <CustomerDocuments customerId={transformedCustomer.id} />}
          {activeTab === 'interactions' && <CustomerInteractions customerId={transformedCustomer.id} />}
        </div>
      </div>
    </div>
  );
}