import React from 'react';
import { usePolicies, useClaims, usePayments, useInvoices } from '../../hooks/useSupabaseData';
import { 
  FileText, 
  AlertTriangle, 
  DollarSign, 
  Calendar, 
  TrendingUp, 
  Users,
  Car,
  Home,
  Building,
  Shield,
  Clock,
  AlertCircle
} from 'lucide-react';

export default function KPITiles() {
  const { data: policies, loading: policiesLoading } = usePolicies();
  const { data: claims, loading: claimsLoading } = useClaims();
  const { data: payments, loading: paymentsLoading } = usePayments();
  const { data: invoices, loading: invoicesLoading } = useInvoices();

  if (policiesLoading || claimsLoading || paymentsLoading || invoicesLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-white rounded-lg shadow p-6 animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
            <div className="h-8 bg-gray-200 rounded w-3/4 mb-2"></div>
            <div className="h-3 bg-gray-200 rounded w-1/3"></div>
          </div>
        ))}
      </div>
    );
  }

  // Calculate KPIs
  const activePolicies = policies.filter(p => p.status === 'Active').length;
  const autoCount = policies.filter(p => p.type.toLowerCase().includes('auto')).length;
  const homeCount = policies.filter(p => p.type.toLowerCase().includes('home')).length;
  const rentersCount = policies.filter(p => p.type.toLowerCase().includes('rent')).length;
  const commercialCount = policies.filter(p => p.type.toLowerCase().includes('commercial')).length;

  const openClaims = claims.filter(c => !c.status?.includes('Closed')).length;
  const closedClaims = claims.filter(c => c.status?.includes('Closed')).length;
  const pendingClaims = claims.filter(c => c.status?.includes('Pending')).length;
  const escalatedClaims = claims.filter(c => c.priority === 'Urgent' || c.priority === 'High').length;

  const totalPremium = policies.reduce((sum, p) => sum + (p.premium || 0), 0);
  const mtdPremium = totalPremium * 0.083; // Mock MTD calculation
  const ytdPremium = totalPremium * 0.75; // Mock YTD calculation

  const renewalsPending = policies.filter(p => p.status === 'Renewal Pending').length;
  const overdueInvoices = invoices.filter(i => i.status === 'Overdue').length;
  const pendingPayments = invoices.filter(i => i.status === 'Pending').length;

  const kpiData = [
    {
      title: 'Active Policies',
      value: activePolicies.toLocaleString(),
      subtitle: `Auto: ${autoCount} • Home: ${homeCount} • Renters: ${rentersCount} • Commercial: ${commercialCount}`,
      icon: FileText,
      color: 'bg-blue-500',
      trend: '+5.2%',
      trendUp: true
    },
    {
      title: 'Claims Volume',
      value: claims.length.toLocaleString(),
      subtitle: `Open: ${openClaims} • Closed: ${closedClaims} • Pending: ${pendingClaims} • Escalated: ${escalatedClaims}`,
      icon: AlertTriangle,
      color: 'bg-orange-500',
      trend: '+2.1%',
      trendUp: true
    },
    {
      title: 'Premium Collected',
      value: `$${(ytdPremium / 1000000).toFixed(1)}M`,
      subtitle: `MTD: $${(mtdPremium / 1000).toFixed(0)}K • YTD: $${(ytdPremium / 1000000).toFixed(1)}M`,
      icon: DollarSign,
      color: 'bg-green-500',
      trend: '+8.7%',
      trendUp: true
    },
    {
      title: 'Renewals Pending',
      value: renewalsPending.toString(),
      subtitle: 'Due in next 30 days',
      icon: Calendar,
      color: 'bg-yellow-500',
      trend: '-3.2%',
      trendUp: false
    },
    {
      title: 'Outstanding Payments',
      value: (overdueInvoices + pendingPayments).toString(),
      subtitle: `Overdue: ${overdueInvoices} • Pending: ${pendingPayments}`,
      icon: AlertCircle,
      color: 'bg-red-500',
      trend: '-1.8%',
      trendUp: false
    },
    {
      title: 'Customer Satisfaction',
      value: '4.7',
      subtitle: 'NPS Score: 68 • 94% satisfaction',
      icon: Users,
      color: 'bg-purple-500',
      trend: '+0.3',
      trendUp: true
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
      {kpiData.map((kpi, index) => (
        <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className={`p-2 rounded-lg ${kpi.color} bg-opacity-10`}>
              <kpi.icon className={`h-6 w-6 ${kpi.color.replace('bg-', 'text-')}`} />
            </div>
            <div className={`flex items-center text-sm font-medium ${
              kpi.trendUp ? 'text-green-600' : 'text-red-600'
            }`}>
              <TrendingUp className={`h-4 w-4 mr-1 ${kpi.trendUp ? '' : 'rotate-180'}`} />
              {kpi.trend}
            </div>
          </div>
          
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-gray-600">{kpi.title}</h3>
            <p className="text-2xl font-bold text-gray-900">{kpi.value}</p>
            <p className="text-xs text-gray-500 leading-relaxed">{kpi.subtitle}</p>
          </div>
        </div>
      ))}
    </div>
  );
}