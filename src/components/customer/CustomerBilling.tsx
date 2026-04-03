import React, { useState } from 'react';
import { CreditCard, DollarSign, Calendar, AlertCircle, CheckCircle, Clock } from 'lucide-react';

const billingData = {
  currentBalance: 0,
  nextPaymentDue: '2024-02-15',
  nextPaymentAmount: 1200,
  paymentMethod: 'Auto-Pay (Bank Account)',
  invoices: [
    {
      id: 'INV-2024-001',
      date: '2024-01-15',
      amount: 1200,
      status: 'Paid',
      dueDate: '2024-02-01',
      policyId: 'P-2024-001234',
      description: 'Auto Insurance Premium',
    },
    {
      id: 'INV-2023-012',
      date: '2023-12-15',
      amount: 600,
      status: 'Paid',
      dueDate: '2024-01-01',
      policyId: 'P-2024-001235',
      description: 'Homeowners Insurance Premium',
    },
    {
      id: 'INV-2023-011',
      date: '2023-11-15',
      amount: 87.50,
      status: 'Paid',
      dueDate: '2023-12-01',
      policyId: 'P-2024-001236',
      description: 'Renters Insurance Premium',
    },
  ],
  paymentHistory: [
    {
      id: 'PAY-2024-001',
      date: '2024-01-10',
      amount: 1200,
      method: 'Bank Transfer',
      status: 'Completed',
      reference: 'TXN-789012345',
    },
    {
      id: 'PAY-2023-012',
      date: '2023-12-10',
      amount: 600,
      method: 'Credit Card',
      status: 'Completed',
      reference: 'TXN-678901234',
    },
    {
      id: 'PAY-2023-011',
      date: '2023-11-10',
      amount: 87.50,
      method: 'Bank Transfer',
      status: 'Completed',
      reference: 'TXN-567890123',
    },
  ],
};

const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case 'paid':
    case 'completed':
      return 'bg-green-100 text-green-800';
    case 'pending':
      return 'bg-yellow-100 text-yellow-800';
    case 'overdue':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

export default function CustomerBilling({ customerId }: { customerId: string }) {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="space-y-6">
      {/* Billing Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100">Current Balance</p>
              <p className="text-3xl font-bold">${billingData.currentBalance}</p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-200" />
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600">Next Payment</p>
              <p className="text-2xl font-bold text-gray-900">${billingData.nextPaymentAmount}</p>
              <p className="text-sm text-gray-500">Due {billingData.nextPaymentDue}</p>
            </div>
            <Calendar className="h-8 w-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600">Payment Method</p>
              <p className="text-lg font-medium text-gray-900">{billingData.paymentMethod}</p>
            </div>
            <CreditCard className="h-8 w-8 text-purple-500" />
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          {[
            { id: 'overview', name: 'Overview' },
            { id: 'invoices', name: 'Invoices' },
            { id: 'payments', name: 'Payment History' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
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
      {activeTab === 'invoices' && (
        <div className="space-y-4">
          {billingData.invoices.map((invoice) => (
            <div key={invoice.id} className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <FileText className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-gray-900">{invoice.description}</h4>
                    <p className="text-sm text-gray-500">Invoice #{invoice.id}</p>
                    <p className="text-sm text-gray-500">Policy: {invoice.policyId}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-gray-900">${invoice.amount}</p>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(invoice.status)}`}>
                    {invoice.status}
                  </span>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
                <span>Invoice Date: {new Date(invoice.date).toLocaleDateString()}</span>
                <span>Due Date: {new Date(invoice.dueDate).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'payments' && (
        <div className="space-y-4">
          {billingData.paymentHistory.map((payment) => (
            <div key={payment.id} className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <DollarSign className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-gray-900">${payment.amount}</h4>
                    <p className="text-sm text-gray-500">Payment #{payment.id}</p>
                    <p className="text-sm text-gray-500">Method: {payment.method}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">{new Date(payment.date).toLocaleDateString()}</p>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(payment.status)}`}>
                    {payment.status}
                  </span>
                  <p className="text-xs text-gray-500 mt-1">Ref: {payment.reference}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h4 className="text-lg font-medium text-gray-900 mb-4">Payment Summary</h4>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Total Paid This Year</span>
                <span className="font-medium">${billingData.paymentHistory.reduce((sum, p) => sum + p.amount, 0).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Average Payment</span>
                <span className="font-medium">${Math.round(billingData.paymentHistory.reduce((sum, p) => sum + p.amount, 0) / billingData.paymentHistory.length)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Payment Method</span>
                <span className="font-medium">{billingData.paymentMethod}</span>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h4 className="text-lg font-medium text-gray-900 mb-4">Upcoming Payments</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Calendar className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="font-medium text-gray-900">Auto Insurance</p>
                    <p className="text-sm text-gray-600">Due {billingData.nextPaymentDue}</p>
                  </div>
                </div>
                <span className="font-bold text-gray-900">${billingData.nextPaymentAmount}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}