import React, { useState } from 'react';
import { useClaims, usePolicies, usePayments } from '../../hooks/useSupabaseData';
import { 
  BarChart3, 
  PieChart, 
  TrendingUp, 
  TrendingDown,
  MapPin,
  AlertTriangle,
  DollarSign
} from 'lucide-react';

export default function ChartsAnalytics() {
  const [activeChart, setActiveChart] = useState('claims-trend');
  const { data: claims } = useClaims();
  const { data: policies } = usePolicies();
  const { data: payments } = usePayments();

  // Calculate analytics data
  const totalPremium = policies.reduce((sum, p) => sum + (p.premium || 0), 0);
  const totalClaimsPaid = claims
    .filter(c => c.status === 'Closed - Paid')
    .reduce((sum, c) => sum + (c.claim_amount || 0), 0);
  
  const lossRatio = totalPremium > 0 ? ((totalClaimsPaid / totalPremium) * 100).toFixed(1) : '0.0';

  // Claims trend data (mock monthly data)
  const claimsTrendData = [
    { month: 'Jan', newClaims: Math.floor(claims.length * 0.15), avgResolution: 12 },
    { month: 'Feb', newClaims: Math.floor(claims.length * 0.18), avgResolution: 14 },
    { month: 'Mar', newClaims: Math.floor(claims.length * 0.16), avgResolution: 11 },
    { month: 'Apr', newClaims: Math.floor(claims.length * 0.17), avgResolution: 13 },
    { month: 'May', newClaims: Math.floor(claims.length * 0.19), avgResolution: 15 },
    { month: 'Jun', newClaims: Math.floor(claims.length * 0.15), avgResolution: 10 },
  ];

  // Premium breakdown by product line
  const premiumBreakdown = [
    { 
      line: 'Auto Insurance', 
      amount: policies.filter(p => p.type.toLowerCase().includes('auto')).reduce((sum, p) => sum + (p.premium || 0), 0),
      color: 'bg-blue-500'
    },
    { 
      line: 'Homeowners', 
      amount: policies.filter(p => p.type.toLowerCase().includes('home')).reduce((sum, p) => sum + (p.premium || 0), 0),
      color: 'bg-green-500'
    },
    { 
      line: 'Renters', 
      amount: policies.filter(p => p.type.toLowerCase().includes('rent')).reduce((sum, p) => sum + (p.premium || 0), 0),
      color: 'bg-purple-500'
    },
    { 
      line: 'Commercial', 
      amount: policies.filter(p => p.type.toLowerCase().includes('commercial')).reduce((sum, p) => sum + (p.premium || 0), 0),
      color: 'bg-orange-500'
    },
  ].filter(item => item.amount > 0);

  // Top claim causes (mock data based on claim types)
  const claimCauses = [
    { cause: 'Auto Accidents', count: claims.filter(c => c.type.toLowerCase().includes('auto')).length, color: 'bg-red-500' },
    { cause: 'Property Damage', count: claims.filter(c => c.type.toLowerCase().includes('property')).length, color: 'bg-orange-500' },
    { cause: 'Theft', count: claims.filter(c => c.description.toLowerCase().includes('theft')).length, color: 'bg-purple-500' },
    { cause: 'Water Damage', count: claims.filter(c => c.description.toLowerCase().includes('water')).length, color: 'bg-blue-500' },
    { cause: 'Liability', count: claims.filter(c => c.type.toLowerCase().includes('liability')).length, color: 'bg-green-500' },
  ].filter(item => item.count > 0).sort((a, b) => b.count - a.count).slice(0, 5);

  const maxClaimCause = Math.max(...claimCauses.map(item => item.count));
  const maxPremium = Math.max(...premiumBreakdown.map(item => item.amount));
  const maxClaims = Math.max(...claimsTrendData.map(item => item.newClaims));

  const chartTabs = [
    { id: 'claims-trend', name: 'Claims Trend', icon: TrendingUp },
    { id: 'premium-breakdown', name: 'Premium Revenue', icon: PieChart },
    { id: 'loss-ratio', name: 'Loss Ratio', icon: BarChart3 },
    { id: 'claim-causes', name: 'Top Claim Causes', icon: AlertTriangle },
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Chart Navigation */}
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium text-gray-900">Analytics & Insights</h3>
          <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
            {chartTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveChart(tab.id)}
                className={`flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  activeChart === tab.id
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <tab.icon className="h-4 w-4 mr-2" />
                {tab.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chart Content */}
      <div className="p-6">
        {activeChart === 'claims-trend' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h4 className="text-lg font-medium text-gray-900">Claims Volume & Resolution Time</h4>
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                  New Claims
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                  Avg Resolution (days)
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-6 gap-4">
              {claimsTrendData.map((item) => (
                <div key={item.month} className="text-center">
                  <div className="text-xs text-gray-500 mb-2">{item.month}</div>
                  <div className="h-32 bg-gray-100 rounded relative flex items-end justify-center">
                    <div
                      className="w-6 bg-blue-500 rounded-t mr-1"
                      style={{ height: `${(item.newClaims / maxClaims) * 100}%` }}
                    ></div>
                    <div
                      className="w-6 bg-green-500 rounded-t ml-1"
                      style={{ height: `${(item.avgResolution / 20) * 100}%` }}
                    ></div>
                  </div>
                  <div className="text-xs text-gray-700 mt-2">
                    <div>{item.newClaims} claims</div>
                    <div className="text-gray-500">{item.avgResolution} days</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeChart === 'premium-breakdown' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h4 className="text-lg font-medium text-gray-900">Premium Revenue by Product Line</h4>
              <div className="text-sm text-gray-600">
                Total: ${(totalPremium / 1000000).toFixed(1)}M
              </div>
            </div>
            
            <div className="space-y-4">
              {premiumBreakdown.map((item) => (
                <div key={item.line} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded ${item.color}`}></div>
                    <span className="text-sm text-gray-700 w-32">{item.line}</span>
                  </div>
                  <div className="flex items-center space-x-3 flex-1">
                    <div className="flex-1 bg-gray-200 rounded-full h-3">
                      <div
                        className={`h-3 rounded-full ${item.color}`}
                        style={{ width: maxPremium > 0 ? `${(item.amount / maxPremium) * 100}%` : '0%' }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-gray-900 w-20 text-right">
                      ${(item.amount / 1000000).toFixed(1)}M
                    </span>
                    <span className="text-sm text-gray-500 w-12 text-right">
                      {totalPremium > 0 ? Math.round((item.amount / totalPremium) * 100) : 0}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeChart === 'loss-ratio' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h4 className="text-lg font-medium text-gray-900">Loss Ratio Analysis</h4>
              <div className="text-sm text-gray-600">
                Claims Paid ÷ Premium Collected
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-blue-50 rounded-lg p-6 text-center">
                <DollarSign className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-blue-900">
                  ${(totalPremium / 1000000).toFixed(1)}M
                </div>
                <div className="text-sm text-blue-700">Premium Collected</div>
              </div>
              
              <div className="bg-red-50 rounded-lg p-6 text-center">
                <AlertTriangle className="h-8 w-8 text-red-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-red-900">
                  ${(totalClaimsPaid / 1000000).toFixed(1)}M
                </div>
                <div className="text-sm text-red-700">Claims Paid</div>
              </div>
              
              <div className={`rounded-lg p-6 text-center ${
                parseFloat(lossRatio) > 80 ? 'bg-red-50' : parseFloat(lossRatio) > 60 ? 'bg-yellow-50' : 'bg-green-50'
              }`}>
                {parseFloat(lossRatio) > 80 ? (
                  <TrendingUp className="h-8 w-8 text-red-600 mx-auto mb-2" />
                ) : (
                  <TrendingDown className="h-8 w-8 text-green-600 mx-auto mb-2" />
                )}
                <div className={`text-2xl font-bold ${
                  parseFloat(lossRatio) > 80 ? 'text-red-900' : parseFloat(lossRatio) > 60 ? 'text-yellow-900' : 'text-green-900'
                }`}>
                  {lossRatio}%
                </div>
                <div className={`text-sm ${
                  parseFloat(lossRatio) > 80 ? 'text-red-700' : parseFloat(lossRatio) > 60 ? 'text-yellow-700' : 'text-green-700'
                }`}>
                  Loss Ratio
                </div>
              </div>
            </div>
          </div>
        )}

        {activeChart === 'claim-causes' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h4 className="text-lg font-medium text-gray-900">Top 5 Claim Causes</h4>
              <div className="text-sm text-gray-600">
                Total Claims: {claims.length}
              </div>
            </div>
            
            <div className="space-y-3">
              {claimCauses.map((item, index) => (
                <div key={item.cause} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="text-sm font-medium text-gray-500 w-4">#{index + 1}</div>
                    <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                    <span className="text-sm text-gray-700">{item.cause}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${item.color}`}
                        style={{ width: maxClaimCause > 0 ? `${(item.count / maxClaimCause) * 100}%` : '0%' }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-gray-900 w-12 text-right">
                      {item.count}
                    </span>
                    <span className="text-sm text-gray-500 w-12 text-right">
                      {claims.length > 0 ? Math.round((item.count / claims.length) * 100) : 0}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}