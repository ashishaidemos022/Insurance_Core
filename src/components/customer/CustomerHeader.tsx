import React from 'react';
import { User, Phone, Mail, MapPin, Calendar, Shield, TrendingUp } from 'lucide-react';

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  dateOfBirth: string;
  customerSince: string;
  status: string;
  riskScore: string;
  totalPremium: number;
  avatar?: string;
}

interface CustomerHeaderProps {
  customer: Customer;
}

export default function CustomerHeader({ customer }: CustomerHeaderProps) {
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'inactive':
        return 'bg-gray-100 text-gray-800';
      case 'suspended':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk.toLowerCase()) {
      case 'low':
        return 'bg-green-100 text-green-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'high':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="h-20 w-20 rounded-full bg-white bg-opacity-20 flex items-center justify-center">
              {customer.avatar ? (
                <img src={customer.avatar} alt={customer.name} className="h-20 w-20 rounded-full" />
              ) : (
                <User className="h-10 w-10 text-white" />
              )}
            </div>
            <div className="text-white">
              <h1 className="text-3xl font-bold">{customer.name}</h1>
              <p className="text-blue-100">Customer ID: {customer.id}</p>
              <div className="flex items-center space-x-4 mt-2">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(customer.status)}`}>
                  {customer.status}
                </span>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getRiskColor(customer.riskScore)}`}>
                  Risk: {customer.riskScore}
                </span>
              </div>
            </div>
          </div>
          
          <div className="text-right text-white">
            <div className="text-sm text-blue-100">Total Annual Premium</div>
            <div className="text-2xl font-bold">${customer.totalPremium.toLocaleString()}</div>
            <div className="text-sm text-blue-100 flex items-center justify-end mt-1">
              <TrendingUp className="h-4 w-4 mr-1" />
              +8.3% this year
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="flex items-center text-sm">
            <Mail className="h-4 w-4 text-gray-400 mr-2" />
            <span className="text-gray-600">{customer.email}</span>
          </div>
          <div className="flex items-center text-sm">
            <Phone className="h-4 w-4 text-gray-400 mr-2" />
            <span className="text-gray-600">{customer.phone}</span>
          </div>
          <div className="flex items-center text-sm">
            <MapPin className="h-4 w-4 text-gray-400 mr-2" />
            <span className="text-gray-600">{customer.address}</span>
          </div>
          <div className="flex items-center text-sm">
            <Calendar className="h-4 w-4 text-gray-400 mr-2" />
            <span className="text-gray-600">Customer since {new Date(customer.customerSince).getFullYear()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}