import React, { useState } from 'react';
import { useClaims, usePolicies } from '../../hooks/useSupabaseData';
import { BarChart3, PieChart, TrendingUp } from 'lucide-react';

export default function ChartsModule() {
  const [activeChart, setActiveChart] = useState('claims');
  const { data: claims, loading: claimsLoading } = useClaims();
  const { data: policies, loading: policiesLoading } = usePolicies();

  if (claimsLoading || policiesLoading) {
    return (
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Analytics Overview</h3>
        </div>
        <div className="p-6">
          <div className="animate-pulse">
            <div className="h-64 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  // Calculate claims by status
  const claimsByStatus = [
    { status: 'FNOL Received', count: claims.filter((c: any) => c.status === 'FNOL Received').length, color: 'bg-blue-500' },
    { status: 'Under Investigation', count: claims.filter((c: any) => c.status === 'Under Investigation').length, color: 'bg-yellow-500' },
    { status: 'Pending Review', count: claims.filter((c: any) => c.status === 'Pending Review').length, color: 'bg-orange-500' },
    { status: 'Closed - Paid', count: claims.filter((c: any) => c.status === 'Closed - Paid').length, color: 'bg-green-500' },
    { status: 'Closed - Denied', count: claims.filter((c: any) => c.status === 'Closed - Denied').length, color: 'bg-red-500' },
  ];

  // Calculate premium by line of business
  const policyTypes = ['Auto', 'Home', 'Commercial', 'Renters'];
  const totalPremium = policies.reduce((sum: number, p: any) => sum + (p.premium || 0), 0);
  
  const premiumByLine = policyTypes.map(type => {
    const typePolicies = policies.filter((p: any) => p.type.toLowerCase().includes(type.toLowerCase()));
    const amount = typePolicies.reduce((sum: number, p: any) => sum + (p.premium || 0), 0);
    const percentage = totalPremium > 0 ? Math.round((amount / totalPremium) * 100) : 0;
    return { line: type, amount, percentage };
  });

  // Mock monthly trend data (would need date-based queries for real implementation)
  const monthlyTrend = [
    { month: 'Jan', claims: Math.floor(claims.length * 0.15), premium: totalPremium * 0.15 / 1000000 },
    { month: 'Feb', claims: Math.floor(claims.length * 0.18), premium: totalPremium * 0.18 / 1000000 },
    { month: 'Mar', claims: Math.floor(claims.length * 0.16), premium: totalPremium * 0.16 / 1000000 },
    { month: 'Apr', claims: Math.floor(claims.length * 0.17), premium: totalPremium * 0.17 / 1000000 },
    { month: 'May', claims: Math.floor(claims.length * 0.19), premium: totalPremium * 0.19 / 1000000 },
    { month: 'Jun', claims: Math.floor(claims.length * 0.15), premium: totalPremium * 0.15 / 1000000 },
  ];

  const maxClaims = Math.max(...claimsByStatus.map(item => item.count));
  const maxPremium = Math.max(...premiumByLine.map(item => item.amount));

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium text-gray-900">Analytics Overview</h3>
          <div className="flex space-x-2">
            <button
              onClick={() => setActiveChart('claims')}
              className={`px-3 py-1 text-sm rounded-md ${
                activeChart === 'claims' 
                  ? 'bg-blue-100 text-blue-700' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <BarChart3 className="h-4 w-4 inline mr-1" />
              Claims
            </button>
            <button
              onClick={() => setActiveChart('premium')}
              className={`px-3 py-1 text-sm rounded-md ${
                activeChart === 'premium' 
                  ? 'bg-blue-100 text-blue-700' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <PieChart className="h-4 w-4 inline mr-1" />
              Premium
            </button>
            <button
              onClick={() => setActiveChart('trend')}
              className={`px-3 py-1 text-sm rounded-md ${
                activeChart === 'trend' 
                  ? 'bg-blue-100 text-blue-700' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <TrendingUp className="h-4 w-4 inline mr-1" />
              Trends
            </button>
          </div>
        </div>
      </div>

      <div className="p-6">
        {activeChart === 'claims' && (
          <div>
            <h4 className="text-sm font-medium text-gray-900 mb-4">Claims by Status</h4>
            <div className="space-y-3">
              {claimsByStatus.map((item) => (
                <div key={item.status} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                    <span className="text-sm text-gray-700">{item.status}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${item.color}`}
                        style={{ width: maxClaims > 0 ? `${(item.count / maxClaims) * 100}%` : '0%' }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-gray-900 w-12 text-right">
                      {item.count}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeChart === 'premium' && (
          <div>
            <h4 className="text-sm font-medium text-gray-900 mb-4">Premium by Line of Business</h4>
            <div className="space-y-3">
              {premiumByLine.map((item) => (
                <div key={item.line} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-sm text-gray-700 w-20">{item.line}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div
                        className="h-2 rounded-full bg-blue-500"
                        style={{ width: `${item.percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-gray-900 w-16 text-right">
                      {item.percentage}%
                    </span>
                    <span className="text-sm text-gray-600 w-20 text-right">
                      ${(item.amount / 1000000).toFixed(1)}M
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeChart === 'trend' && (
          <div>
            <h4 className="text-sm font-medium text-gray-900 mb-4">Monthly Trends</h4>
            <div className="space-y-4">
              <div className="grid grid-cols-6 gap-4">
                {monthlyTrend.map((item) => (
                  <div key={item.month} className="text-center">
                    <div className="text-xs text-gray-500 mb-2">{item.month}</div>
                    <div className="h-20 bg-gray-100 rounded relative flex items-end justify-center">
                      <div
                        className="w-full bg-blue-500 rounded-b"
                        style={{ height: `${(item.claims / Math.max(...monthlyTrend.map(m => m.claims))) * 100}%` }}
                      ></div>
                    </div>
                    <div className="text-xs text-gray-700 mt-1">{item.claims}</div>
                    <div className="text-xs text-gray-500">${item.premium.toFixed(1)}M</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}