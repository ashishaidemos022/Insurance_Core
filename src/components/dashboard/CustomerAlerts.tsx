import React, { useState } from 'react';
import { useCustomers, usePolicies, useClaims } from '../../hooks/useSupabaseData';
import { 
  AlertTriangle, 
  Clock, 
  DollarSign, 
  Shield, 
  Users,
  ChevronRight,
  Filter,
  Bell
} from 'lucide-react';

const alertTypes = {
  expiring: { icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-200' },
  multiple_claims: { icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200' },
  fraud: { icon: Shield, color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200' },
  lapse_risk: { icon: DollarSign, color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-200' },
  high_value: { icon: Users, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200' },
};

export default function CustomerAlerts() {
  const [filterType, setFilterType] = useState('all');
  const { data: customers } = useCustomers();
  const { data: policies } = usePolicies();
  const { data: claims } = useClaims();

  // Generate customer alerts based on real data
  const generateAlerts = () => {
    const alerts = [];

    // High-value customers with expiring policies
    const expiringPolicies = policies.filter(p => {
      const expirationDate = new Date(p.expiration_date);
      const thirtyDaysFromNow = new Date();
      thirtyDaysFromNow.setDate(thirtyDaysFromNow.getDate() + 30);
      return expirationDate <= thirtyDaysFromNow && p.premium > 2000;
    });

    expiringPolicies.forEach(policy => {
      const customer = customers.find(c => c.customer_id === policy.customer_id);
      if (customer) {
        alerts.push({
          id: `expiring-${policy.id}`,
          type: 'expiring',
          title: 'High-Value Policy Expiring',
          description: `${policy.type} policy ($${policy.premium}/year) expires ${new Date(policy.expiration_date).toLocaleDateString()}`,
          customerName: `${customer.first_name} ${customer.last_name}`,
          customerId: customer.customer_id,
          priority: 'high',
          value: policy.premium,
          daysUntil: Math.ceil((new Date(policy.expiration_date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)),
        });
      }
    });

    // Customers with multiple open claims
    const customerClaimCounts = {};
    claims.filter(c => !c.status?.includes('Closed')).forEach(claim => {
      customerClaimCounts[claim.customer_id] = (customerClaimCounts[claim.customer_id] || 0) + 1;
    });

    Object.entries(customerClaimCounts).forEach(([customerId, claimCount]) => {
      if (claimCount >= 2) {
        const customer = customers.find(c => c.customer_id === customerId);
        if (customer) {
          alerts.push({
            id: `multiple-claims-${customerId}`,
            type: 'multiple_claims',
            title: 'Multiple Open Claims',
            description: `Customer has ${claimCount} open claims requiring attention`,
            customerName: `${customer.first_name} ${customer.last_name}`,
            customerId: customer.customer_id,
            priority: 'high',
            value: claimCount,
          });
        }
      }
    });

    // Policies at risk of lapse (renewal pending)
    const lapseRiskPolicies = policies.filter(p => p.status === 'Renewal Pending');
    lapseRiskPolicies.forEach(policy => {
      const customer = customers.find(c => c.customer_id === policy.customer_id);
      if (customer) {
        alerts.push({
          id: `lapse-risk-${policy.id}`,
          type: 'lapse_risk',
          title: 'Policy Lapse Risk',
          description: `${policy.type} policy renewal pending - risk of lapse`,
          customerName: `${customer.first_name} ${customer.last_name}`,
          customerId: customer.customer_id,
          priority: 'medium',
          value: policy.premium,
        });
      }
    });

    // High-value customers (top 10% by premium)
    const sortedPolicies = [...policies].sort((a, b) => (b.premium || 0) - (a.premium || 0));
    const topPolicies = sortedPolicies.slice(0, Math.ceil(sortedPolicies.length * 0.1));
    
    topPolicies.forEach(policy => {
      const customer = customers.find(c => c.customer_id === policy.customer_id);
      if (customer && policy.premium > 5000) {
        alerts.push({
          id: `high-value-${policy.id}`,
          type: 'high_value',
          title: 'High-Value Customer',
          description: `Premium customer with ${policy.type} policy worth $${policy.premium}/year`,
          customerName: `${customer.first_name} ${customer.last_name}`,
          customerId: customer.customer_id,
          priority: 'low',
          value: policy.premium,
        });
      }
    });

    return alerts.sort((a, b) => {
      const priorityOrder = { high: 3, medium: 2, low: 1 };
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    });
  };

  const alerts = generateAlerts();
  const filteredAlerts = filterType === 'all' 
    ? alerts 
    : alerts.filter(alert => alert.type === filterType);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600';
      case 'medium': return 'text-yellow-600';
      case 'low': return 'text-green-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <h3 className="text-lg font-medium text-gray-900">Customer Alerts</h3>
            <Bell className="h-5 w-5 text-orange-500" />
            {filteredAlerts.length > 0 && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                {filteredAlerts.length}
              </span>
            )}
          </div>
          
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <select 
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="text-sm border border-gray-300 rounded-md px-3 py-1"
            >
              <option value="all">All Alerts</option>
              <option value="expiring">Expiring Policies</option>
              <option value="multiple_claims">Multiple Claims</option>
              <option value="fraud">Fraud Alerts</option>
              <option value="lapse_risk">Lapse Risk</option>
              <option value="high_value">High-Value</option>
            </select>
          </div>
        </div>
      </div>

      {/* Alerts List */}
      <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
        {filteredAlerts.map((alert) => {
          const typeConfig = alertTypes[alert.type as keyof typeof alertTypes];
          const IconComponent = typeConfig?.icon || AlertTriangle;
          
          return (
            <div 
              key={alert.id} 
              className={`px-6 py-4 hover:bg-gray-50 cursor-pointer border-l-4 ${typeConfig?.border} ${typeConfig?.bg}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`p-2 rounded-lg bg-white shadow-sm`}>
                    <IconComponent className={`h-5 w-5 ${typeConfig?.color}`} />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h4 className="text-sm font-medium text-gray-900">{alert.title}</h4>
                      <span className={`text-xs font-medium uppercase ${getPriorityColor(alert.priority)}`}>
                        {alert.priority}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{alert.description}</p>
                    
                    <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                      <div className="flex items-center">
                        <Users className="h-3 w-3 mr-1" />
                        {alert.customerName}
                      </div>
                      {alert.daysUntil !== undefined && (
                        <div className="flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          {alert.daysUntil} days
                        </div>
                      )}
                      {alert.value && (
                        <div className="flex items-center">
                          <DollarSign className="h-3 w-3 mr-1" />
                          {typeof alert.value === 'number' && alert.value > 1000 
                            ? `$${alert.value.toLocaleString()}`
                            : alert.value
                          }
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                
                <ChevronRight className="h-4 w-4 text-gray-400" />
              </div>
            </div>
          );
        })}
      </div>

      {filteredAlerts.length === 0 && (
        <div className="px-6 py-12 text-center">
          <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Alerts</h3>
          <p className="text-gray-500">
            {filterType === 'all' 
              ? 'All customers are in good standing.' 
              : `No ${filterType.replace('_', ' ')} alerts at this time.`
            }
          </p>
        </div>
      )}
    </div>
  );
}