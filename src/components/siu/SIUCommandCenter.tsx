import React, { useState } from 'react';
import { useClaims, useCustomers, useFlaggedClaims } from '../../hooks/useSupabaseData';
import { 
  Shield, 
  Search, 
  Plus, 
  Filter,
  AlertTriangle,
  Clock,
  DollarSign,
  TrendingUp,
  Eye,
  Phone,
  FileText,
  ChevronRight,
  Calendar,
  User,
  MapPin,
  Activity,
  Network,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';
import CaseDetailDrawer from './CaseDetailDrawer';
import AddCaseModal from './AddCaseModal';

// Mock SIU cases based on real claims data with fraud indicators
const generateSIUCases = (claims: any[], customers: any[]) => {
  return claims.map((claim, index) => {
    const customer = customers.find(c => c.customer_id === claim.customer_id);
    const customerName = customer ? `${customer.first_name} ${customer.last_name}` : 'Unknown';
    
    // Generate risk scores and fraud indicators
    const riskFactors = [
      'Multiple claims in short timeframe',
      'Unusual accident location',
      'High claim amount vs policy premium',
      'Inconsistent witness statements',
      'Previous fraud history',
      'Suspicious documentation timing'
    ];
    
    const riskScore = index % 3 === 0 ? 'High' : index % 2 === 0 ? 'Medium' : 'Low';
    const status = ['New', 'Under Review', 'Escalated', 'Closed'][index % 4];
    const investigator = ['Sarah Johnson', 'Mike Chen', 'Lisa Rodriguez', 'Unassigned'][index % 4];
    
    return {
      id: claim.id,
      claimNumber: claim.claim_number,
      customerName,
      customerId: claim.customer_id,
      policyId: claim.policy_id,
      type: claim.type,
      riskScore,
      status,
      investigator,
      daysOpen: Math.floor(Math.random() * 45) + 1,
      lastUpdated: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      incidentDate: claim.incident_date,
      location: claim.location,
      description: claim.description,
      claimAmount: claim.claim_amount || 0,
      riskFactors: riskFactors.slice(0, Math.floor(Math.random() * 3) + 1),
      aiInsight: `AI detected ${riskFactors[Math.floor(Math.random() * riskFactors.length)].toLowerCase()}`,
      priority: claim.priority,
      fraudSavings: Math.floor(Math.random() * 50000) + 5000,
    };
  });
};

const getRiskColor = (risk: string) => {
  switch (risk) {
    case 'High': return 'bg-red-100 text-red-800 border-red-200';
    case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'Low': return 'bg-green-100 text-green-800 border-green-200';
    default: return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'New': return 'bg-blue-100 text-blue-800';
    case 'Under Review': return 'bg-yellow-100 text-yellow-800';
    case 'Escalated': return 'bg-red-100 text-red-800';
    case 'Closed': return 'bg-green-100 text-green-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

export default function SIUCommandCenter() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCase, setSelectedCase] = useState<any>(null);
  const [showAddCaseModal, setShowAddCaseModal] = useState(false);
  const [filters, setFilters] = useState({
    dateRange: 'last30',
    riskLevel: 'all',
    claimType: 'all',
    status: 'all',
    investigator: 'all'
  });

  const { data: claims } = useClaims();
  const { data: customers } = useCustomers();
  const { data: flaggedClaims, loading: flaggedClaimsLoading } = useFlaggedClaims();

  // Track previously seen claim IDs to detect new ones
  const [previousClaimIds, setPreviousClaimIds] = React.useState<Set<string>>(new Set());
  const [newClaimIds, setNewClaimIds] = React.useState<Set<string>>(new Set());
  const [lastClaimCount, setLastClaimCount] = React.useState(0);

  // Sort flagged claims by last_activity (most recent first)
  const sortedFlaggedClaims = React.useMemo(() => {
    return [...flaggedClaims].sort((a, b) => {
      const dateA = new Date(a.last_activity || a.updated_at || 0);
      const dateB = new Date(b.last_activity || b.updated_at || 0);
      return dateB.getTime() - dateA.getTime();
    });
  }, [flaggedClaims]);

  // Detect new claims when data updates
  React.useEffect(() => {
    // Check if we have more claims than before (new claim added)
    if (flaggedClaims.length > lastClaimCount && flaggedClaims.length > 0) {
      const newestClaimId = sortedFlaggedClaims[0]?.id;
      if (newestClaimId) {
        setNewClaimIds(new Set([newestClaimId]));
        
      }
    }
    
    // Update the count for next comparison
    setLastClaimCount(flaggedClaims.length);
  }, [flaggedClaims.length, sortedFlaggedClaims]);

  // Generate SIU cases from real data
  const siuCases = generateSIUCases(claims, customers);

  // Filter cases based on search and filters
  const filteredCases = siuCases.filter(case_ => {
    const matchesSearch = case_.claimNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         case_.customerName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRisk = filters.riskLevel === 'all' || case_.riskScore.toLowerCase() === filters.riskLevel.toLowerCase();
    const matchesType = filters.claimType === 'all' || case_.type.toLowerCase().includes(filters.claimType.toLowerCase());
    const matchesStatus = filters.status === 'all' || case_.status.toLowerCase().replace(' ', '_') === filters.status.toLowerCase();
    const matchesInvestigator = filters.investigator === 'all' || case_.investigator === filters.investigator;
    
    return matchesSearch && matchesRisk && matchesType && matchesStatus && matchesInvestigator;
  });

  // Calculate KPIs
  const activeInvestigations = siuCases.filter(c => c.status !== 'Closed').length;
  const highRiskCases = siuCases.filter(c => c.riskScore === 'High').length;
  const casesThisWeek = Math.floor(siuCases.length * 0.3);
  
  // Static values to prevent flickering
  const avgInvestigationTime = 18;
  const fraudSavingsYTD = 2400000; // $2.4M

  // Chart data
  const riskDistribution = [
    { risk: 'High', count: siuCases.filter(c => c.riskScore === 'High').length, color: 'bg-red-500' },
    { risk: 'Medium', count: siuCases.filter(c => c.riskScore === 'Medium').length, color: 'bg-yellow-500' },
    { risk: 'Low', count: siuCases.filter(c => c.riskScore === 'Low').length, color: 'bg-green-500' },
  ];

  const casesByType = [
    { type: 'Auto', count: siuCases.filter(c => c.type.toLowerCase().includes('auto')).length },
    { type: 'Property', count: siuCases.filter(c => c.type.toLowerCase().includes('property')).length },
    { type: 'Liability', count: siuCases.filter(c => c.type.toLowerCase().includes('liability')).length },
    { type: 'Theft', count: siuCases.filter(c => c.type.toLowerCase().includes('theft')).length },
  ].filter(item => item.count > 0);

  const maxTypeCount = Math.max(...casesByType.map(item => item.count));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-red-100 rounded-lg">
              <Shield className="h-8 w-8 text-red-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Special Investigations Unit (SIU)</h1>
              <p className="text-gray-600">Command Center</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search claim # or customer..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>
            <button 
              onClick={() => setShowAddCaseModal(true)}
              className="bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-700 flex items-center"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Case
            </button>
          </div>
        </div>
      </div>

      {/* KPI Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 cursor-pointer hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Investigations</p>
              <p className="text-3xl font-bold text-gray-900">{activeInvestigations}</p>
            </div>
            <Activity className="h-8 w-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 cursor-pointer hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">High-Risk Cases</p>
              <p className="text-3xl font-bold text-red-600">{highRiskCases}</p>
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800 mt-1">
                Critical
              </span>
            </div>
            <AlertTriangle className="h-8 w-8 text-red-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 cursor-pointer hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Investigation Time</p>
              <p className="text-3xl font-bold text-gray-900">{avgInvestigationTime}</p>
              <p className="text-sm text-gray-500">days</p>
            </div>
            <Clock className="h-8 w-8 text-yellow-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 cursor-pointer hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Fraud Savings (YTD)</p>
              <p className="text-3xl font-bold text-green-600">${(fraudSavingsYTD / 1000000).toFixed(1)}M</p>
              <div className="flex items-center text-sm text-green-600 mt-1">
                <TrendingUp className="h-3 w-3 mr-1" />
                +12.3%
              </div>
            </div>
            <DollarSign className="h-8 w-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 cursor-pointer hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Cases This Week</p>
              <p className="text-3xl font-bold text-gray-900">{casesThisWeek}</p>
              <p className="text-sm text-gray-500">new cases</p>
            </div>
            <Calendar className="h-8 w-8 text-purple-500" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-4">
          <Filter className="h-5 w-5 text-gray-400" />
          
          <select 
            value={filters.dateRange}
            onChange={(e) => setFilters({...filters, dateRange: e.target.value})}
            className="text-sm border border-gray-300 rounded-md px-3 py-2"
          >
            <option value="last30">Last 30 Days</option>
            <option value="ytd">Year to Date</option>
            <option value="custom">Custom Range</option>
          </select>

          <select 
            value={filters.riskLevel}
            onChange={(e) => setFilters({...filters, riskLevel: e.target.value})}
            className="text-sm border border-gray-300 rounded-md px-3 py-2"
          >
            <option value="all">All Risk Levels</option>
            <option value="high">High Risk</option>
            <option value="medium">Medium Risk</option>
            <option value="low">Low Risk</option>
          </select>

          <select 
            value={filters.claimType}
            onChange={(e) => setFilters({...filters, claimType: e.target.value})}
            className="text-sm border border-gray-300 rounded-md px-3 py-2"
          >
            <option value="all">All Claim Types</option>
            <option value="auto">Auto</option>
            <option value="property">Property</option>
            <option value="liability">Liability</option>
            <option value="theft">Theft</option>
          </select>

          <select 
            value={filters.status}
            onChange={(e) => setFilters({...filters, status: e.target.value})}
            className="text-sm border border-gray-300 rounded-md px-3 py-2"
          >
            <option value="all">All Statuses</option>
            <option value="new">New</option>
            <option value="under_review">Under Review</option>
            <option value="escalated">Escalated</option>
            <option value="closed">Closed</option>
          </select>

          <select 
            value={filters.investigator}
            onChange={(e) => setFilters({...filters, investigator: e.target.value})}
            className="text-sm border border-gray-300 rounded-md px-3 py-2"
          >
            <option value="all">All Investigators</option>
            <option value="Sarah Johnson">Sarah Johnson</option>
            <option value="Mike Chen">Mike Chen</option>
            <option value="Lisa Rodriguez">Lisa Rodriguez</option>
            <option value="Unassigned">Unassigned</option>
          </select>
        </div>

        <div className="mt-4 text-sm text-gray-600">
          Showing {filteredCases.length} of {siuCases.length} cases
        </div>
      </div>

      {/* Visual Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Risk Distribution */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Fraud Risk Distribution</h3>
          <div className="space-y-3">
            {riskDistribution.map((item) => (
              <div key={item.risk} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-4 h-4 rounded ${item.color}`}></div>
                  <span className="text-sm text-gray-700">{item.risk} Risk</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${item.color}`}
                      style={{ width: siuCases.length > 0 ? `${(item.count / siuCases.length) * 100}%` : '0%' }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-gray-900 w-8 text-right">
                    {item.count}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cases by Type */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Cases by Type</h3>
          <div className="space-y-3">
            {casesByType.map((item) => (
              <div key={item.type} className="flex items-center justify-between">
                <span className="text-sm text-gray-700">{item.type}</span>
                <div className="flex items-center space-x-3">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div
                      className="h-2 rounded-full bg-blue-500"
                      style={{ width: maxTypeCount > 0 ? `${(item.count / maxTypeCount) * 100}%` : '0%' }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-gray-900 w-8 text-right">
                    {item.count}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Live Investigation Queue */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-gray-900">Live Investigation Queue</h3>
            <div className="flex items-center space-x-2">
              <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-green-600 font-medium">Live Data</span>
            </div>
          </div>
        </div>

        {flaggedClaimsLoading ? (
          <div className="p-6">
            <div className="animate-pulse space-y-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-16 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Claim #
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Risk Score
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Investigator
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Days Open
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Last Updated
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {sortedFlaggedClaims.map((flaggedClaim: any) => {
                  const customerName = flaggedClaim.customers 
                    ? `${flaggedClaim.customers.first_name} ${flaggedClaim.customers.last_name}` 
                    : 'Unknown Customer';
                  const claimNumber = flaggedClaim.claims?.claim_number || 'Unknown';
                  const claimType = flaggedClaim.claims?.type || 'Unknown';
                  const investigatorName = flaggedClaim.app_users?.name || 'Unassigned';
                  const isNewClaim = newClaimIds.has(flaggedClaim.id);
                  
                  return (
                    <tr 
                      key={flaggedClaim.id} 
                      className={`hover:bg-gray-50 cursor-pointer transition-colors duration-300 ${
                        isNewClaim ? 'bg-green-50 border-l-4 border-l-green-500 animate-pulse' : ''
                      }`}
                      onClick={() => {
                        setSelectedCase({
                          id: flaggedClaim.id,
                          claimNumber: claimNumber,
                          customerName: customerName,
                          customerId: flaggedClaim.customer_id,
                          policyId: flaggedClaim.policy_id,
                          type: claimType,
                          riskScore: flaggedClaim.risk_score,
                          status: flaggedClaim.status,
                          investigator: investigatorName,
                          daysOpen: flaggedClaim.days_open || 0,
                          lastUpdated: flaggedClaim.last_activity || flaggedClaim.updated_at,
                          incidentDate: flaggedClaim.claims?.incident_date,
                          location: flaggedClaim.claims?.location,
                          description: flaggedClaim.claims?.description,
                          claimAmount: 0,
                          riskFactors: typeof flaggedClaim.risk_factors === 'string' 
                            ? JSON.parse(flaggedClaim.risk_factors) 
                            : (flaggedClaim.risk_factors || []),
                          aiInsight: flaggedClaim.ai_insight,
                          priority: flaggedClaim.priority,
                          fraudSavings: flaggedClaim.fraud_savings || 0,
                        });
                        // Clear highlight when row is clicked
                        if (isNewClaim) {
                          setNewClaimIds(new Set());
                        }
                      }}
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        {isNewClaim && (
                          <div className="flex items-center mb-1">
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 animate-bounce">
                              NEW
                            </span>
                          </div>
                        )}
                        <div>
                          <div className="text-sm font-medium text-gray-900">{claimNumber}</div>
                          <div className="text-sm text-gray-500">{customerName}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getRiskColor(flaggedClaim.risk_score)}`}>
                          {flaggedClaim.risk_score}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {claimType}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(flaggedClaim.status)}`}>
                          {flaggedClaim.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {investigatorName}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 text-gray-400 mr-1" />
                          {flaggedClaim.days_open || 0} days
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(flaggedClaim.last_activity || flaggedClaim.updated_at).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedCase({
                              id: flaggedClaim.id,
                              claimNumber: claimNumber,
                              customerName: customerName,
                              customerId: flaggedClaim.customer_id,
                              policyId: flaggedClaim.policy_id,
                              type: claimType,
                              riskScore: flaggedClaim.risk_score,
                              status: flaggedClaim.status,
                              investigator: investigatorName,
                              daysOpen: flaggedClaim.days_open || 0,
                              lastUpdated: flaggedClaim.last_activity || flaggedClaim.updated_at,
                              incidentDate: flaggedClaim.claims?.incident_date,
                              location: flaggedClaim.claims?.location,
                              description: flaggedClaim.claims?.description,
                              claimAmount: 0,
                              riskFactors: flaggedClaim.risk_factors || [],
                              aiInsight: flaggedClaim.ai_insight,
                              priority: flaggedClaim.priority,
                              fraudSavings: flaggedClaim.fraud_savings || 0,
                            });
                            // Clear highlight when row is clicked
                            if (isNewClaim) {
                              setNewClaimIds(new Set());
                            }
                          }}
                          className="text-red-600 hover:text-red-900 mr-3"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <ChevronRight className="h-4 w-4 text-gray-400" />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {!flaggedClaimsLoading && flaggedClaims.length === 0 && (
          <div className="px-6 py-12 text-center">
            <Shield className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Live Cases</h3>
            <p className="text-gray-500">No flagged claims found in the database.</p>
          </div>
        )}
      </div>

      {/* Case Detail Drawer */}
      {selectedCase && (
        <CaseDetailDrawer
          case_={selectedCase}
          isOpen={!!selectedCase}
          onClose={() => setSelectedCase(null)}
        />
      )}

      {/* Add Case Modal */}
      <AddCaseModal
        isOpen={showAddCaseModal}
        onClose={() => setShowAddCaseModal(false)}
        onCaseAdded={() => {
          // Refresh flagged claims data
          window.location.reload();
        }}
      />
    </div>
  );
}