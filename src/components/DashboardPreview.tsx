import React, { useMemo, useState } from 'react';
import { MOCK_CUSTOMERS, HealthStatus, Customer } from '../data/mockData';
import { format } from 'date-fns';
import { AlertCircle, CheckCircle2, AlertTriangle, ArrowUpRight, ArrowDownRight, Send, Plus, Users } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';
import AccountModal from './AccountModal';

export default function DashboardPreview() {
  const [healthFilter, setHealthFilter] = useState<'All' | HealthStatus>('At-Risk');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  const totalCustomers = MOCK_CUSTOMERS.length;
  const totalMRR = MOCK_CUSTOMERS.reduce((acc, c) => acc + c.mrr, 0);

  const healthCounts = useMemo(() => {
    return MOCK_CUSTOMERS.reduce((acc, c) => {
      acc[c.healthStatus] = (acc[c.healthStatus] || 0) + 1;
      return acc;
    }, {} as Record<HealthStatus, number>);
  }, []);

  const filteredCustomers = useMemo(() => {
    return MOCK_CUSTOMERS.filter(c => healthFilter === 'All' || c.healthStatus === healthFilter).sort((a, b) => b.mrr - a.mrr);
  }, [healthFilter]);

  const recentActivityByTier = useMemo(() => {
    const activityInfo = {
      Enterprise: { avgEngagement: 0, latestActivity: null as string | null, count: 0 },
      Growth: { avgEngagement: 0, latestActivity: null as string | null, count: 0 },
      Starter: { avgEngagement: 0, latestActivity: null as string | null, count: 0 }
    };
    
    MOCK_CUSTOMERS.forEach(c => {
      activityInfo[c.tier].avgEngagement += c.engagementScore;
      activityInfo[c.tier].count += 1;
      if (!activityInfo[c.tier].latestActivity || new Date(c.lastActivity) > new Date(activityInfo[c.tier].latestActivity!)) {
        activityInfo[c.tier].latestActivity = c.lastActivity;
      }
    });

    return [
      { tier: 'Enterprise', avgEngagement: Math.round(activityInfo.Enterprise.avgEngagement / activityInfo.Enterprise.count), ...activityInfo.Enterprise },
      { tier: 'Growth', avgEngagement: Math.round(activityInfo.Growth.avgEngagement / activityInfo.Growth.count), ...activityInfo.Growth },
      { tier: 'Starter', avgEngagement: Math.round(activityInfo.Starter.avgEngagement / activityInfo.Starter.count), ...activityInfo.Starter },
    ];
  }, []);

  const formatCurrency = (val: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="space-y-6">
      {/* Top Banner (Similar to the mock image) */}
      <div className="bg-primary rounded-2xl p-5 md:p-6 text-white flex flex-col md:flex-row md:justify-between items-start md:items-center gap-4 shadow-sm">
        <div>
           <div className="text-primary-light/80 text-xs md:text-sm font-medium mb-1">Total MRR</div>
           <div className="text-3xl md:text-4xl font-display font-semibold flex items-end gap-3 flex-wrap">
              {formatCurrency(totalMRR)}
              <span className="text-white text-xs font-medium flex items-center bg-secondary/20 px-2 py-0.5 rounded text-[#00D084] mb-1">
                 12.5% <ArrowUpRight size={14} className="ml-1" />
              </span>
           </div>
        </div>
        <div className="flex items-center gap-2 md:gap-3 w-full md:w-auto mt-2 md:mt-0">
           <button className="flex-1 md:flex-none justify-center bg-white/10 text-white text-sm font-medium px-4 py-2 rounded-lg flex items-center hover:bg-white/20 transition">
             Action Required
           </button>
           <button className="bg-white/10 text-white font-medium px-3 py-2 rounded-lg flex items-center hover:bg-white/20 transition">
             <Plus size={18} />
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Health Overview */}
        <div className="bg-white rounded-xl border border-gray-100 p-4 md:p-5 shadow-sm col-span-1 lg:col-span-2">
            <h3 className="text-gray-800 font-semibold mb-4 text-sm md:text-base">Customer Health Overview</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <HealthMetric label="Healthy" count={healthCounts['Healthy'] || 0} total={totalCustomers} color="text-green-500" bg="bg-green-100" icon={<CheckCircle2 size={18} className="text-green-600" />} />
              <HealthMetric label="Needs Attention" count={healthCounts['Needs Attention'] || 0} total={totalCustomers} color="text-yellow-500" bg="bg-yellow-100" icon={<AlertTriangle size={18} className="text-yellow-600" />} />
              <HealthMetric label="At-Risk" count={healthCounts['At-Risk'] || 0} total={totalCustomers} color="text-red-500" bg="bg-red-100" icon={<AlertCircle size={18} className="text-red-600" />} />
            </div>
        </div>

        {/* Engagement Summary by Tier */}
        <div className="bg-white rounded-xl border border-gray-100 p-4 md:p-5 shadow-sm flex flex-col">
           <h3 className="text-gray-800 font-semibold mb-4 text-sm md:text-base">Avg Engagement by Tier</h3>
           <div className="flex-1 w-full min-h-[160px]">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={recentActivityByTier} layout="vertical" margin={{ top: 0, right: 30, left: 0, bottom: 0 }}>
                 <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#eee" />
                 <XAxis type="number" domain={[0, 100]} hide />
                 <YAxis dataKey="tier" type="category" axisLine={false} tickLine={false} tick={{fill: '#4b5563', fontSize: 12}} width={70} />
                 <Tooltip 
                   cursor={{fill: '#f3f4f6'}}
                   formatter={(value: number) => [`${value}/100`, 'Avg Engagement']}
                   contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                 />
                 <Bar dataKey="avgEngagement" radius={[0, 4, 4, 0]} barSize={20} animationDuration={1000}>
                   {recentActivityByTier.map((entry, index) => {
                     const color = entry.tier === 'Enterprise' ? '#0B5C53' : entry.tier === 'Growth' ? '#3b82f6' : '#9ca3af';
                     return <Cell key={`cell-${index}`} fill={color} />;
                   })}
                 </Bar>
               </BarChart>
             </ResponsiveContainer>
           </div>
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-4 md:p-5 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
           <div className="flex items-center gap-3">
              <h3 className="text-gray-800 font-semibold flex items-center gap-2 text-sm md:text-base">
                 {healthFilter === 'At-Risk' ? <AlertCircle size={18} className="text-red-500" /> : 
                  healthFilter === 'Needs Attention' ? <AlertTriangle size={18} className="text-yellow-500" /> :
                  healthFilter === 'Healthy' ? <CheckCircle2 size={18} className="text-green-500" /> :
                  <Users size={18} className="text-gray-500" />}
                 Accounts
              </h3>
              <span className={`text-[10px] md:text-xs font-semibold px-2 py-0.5 rounded-full ${
                healthFilter === 'At-Risk' ? 'bg-red-100 text-red-700' : 
                healthFilter === 'Needs Attention' ? 'bg-yellow-100 text-yellow-700' :
                healthFilter === 'Healthy' ? 'bg-green-100 text-green-700' :
                'bg-gray-100 text-gray-700'
              }`}>
                {filteredCustomers.length}
              </span>
           </div>
           
           <div className="flex overflow-x-auto pb-1 sm:pb-0 items-center gap-1 bg-gray-50 p-1 rounded-lg border border-gray-100 no-scrollbar">
             {(['All', 'At-Risk', 'Needs Attention', 'Healthy'] as const).map(status => (
                <button
                  key={status}
                  onClick={() => setHealthFilter(status)}
                  className={`px-2.5 py-1 text-[10px] md:text-xs font-medium rounded-md transition whitespace-nowrap ${healthFilter === status ? 'bg-white shadow-sm text-gray-900 border border-gray-200/50' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  {status === 'Needs Attention' ? 'Needs Attn' : status}
                </button>
             ))}
           </div>
        </div>
        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-sm text-left text-gray-500">
            <thead className="text-[10px] md:text-xs text-gray-400 uppercase bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-4 md:px-6 py-3 font-medium">Customer</th>
                <th className="px-4 md:px-6 py-3 font-medium">Status / Tier</th>
                <th className="px-4 md:px-6 py-3 font-medium hidden sm:table-cell">MRR</th>
                <th className="px-4 md:px-6 py-3 font-medium hidden md:table-cell">Churn Reason</th>
                <th className="px-4 md:px-6 py-3 font-medium hidden lg:table-cell">Assigned CSM</th>
                <th className="px-4 md:px-6 py-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.map(customer => (
                <tr 
                  key={customer.id} 
                  onClick={() => setSelectedCustomer(customer)}
                  className="bg-white border-b border-gray-50 hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <td className="px-4 md:px-6 py-4 font-medium text-gray-900">
                    <div className="flex flex-col">
                      <span className="truncate max-w-[120px] md:max-w-none">{customer.name}</span>
                      <span className="sm:hidden text-[10px] text-gray-400 font-mono mt-0.5">{formatCurrency(customer.mrr)}</span>
                    </div>
                  </td>
                  <td className="px-4 md:px-6 py-4">
                     <div className="flex flex-col gap-1 items-start">
                       <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold flex items-center gap-1 ${
                          customer.healthStatus === 'At-Risk' ? 'bg-red-100 text-red-700' : 
                          customer.healthStatus === 'Needs Attention' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-green-100 text-green-700'
                       }`}>
                          {customer.healthStatus === 'At-Risk' ? <AlertCircle size={10} /> : customer.healthStatus === 'Needs Attention' ? <AlertTriangle size={10} /> : <CheckCircle2 size={10} />}
                          <span className="hidden xs:inline">{customer.healthStatus}</span>
                          <span className="xs:hidden">{customer.healthStatus === 'Needs Attention' ? 'Needs Attn' : customer.healthStatus}</span>
                       </span>
                       <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${customer.tier === 'Enterprise' ? 'bg-purple-100 text-purple-700' : customer.tier === 'Growth' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}>
                          {customer.tier}
                       </span>
                     </div>
                  </td>
                  <td className="px-4 md:px-6 py-4 font-mono hidden sm:table-cell">{formatCurrency(customer.mrr)}</td>
                  <td className={`px-4 md:px-6 py-4 font-medium hidden md:table-cell ${customer.healthStatus === 'At-Risk' ? 'text-red-600' : 'text-gray-400'}`}>
                    <span className="truncate block max-w-[150px]">{customer.healthStatus === 'At-Risk' ? (customer.churnRiskReason || 'Unknown') : '-'}</span>
                  </td>
                  <td className="px-4 md:px-6 py-4 text-gray-600 hidden lg:table-cell">
                     <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center text-xs font-bold shrink-0">
                           {customer.csm.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="truncate">{customer.csm}</span>
                     </div>
                  </td>
                  <td className="px-4 md:px-6 py-4 text-right">
                    <button className="text-primary hover:text-primary/80 font-medium text-xs md:text-sm">Review</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredCustomers.length === 0 && (
             <div className="p-8 text-center text-gray-500">
                No customers found matching the selected filters.
             </div>
          )}
        </div>
      </div>
      
      {/* Account Details Modal */}
      <AccountModal 
        customer={selectedCustomer} 
        onClose={() => setSelectedCustomer(null)} 
      />
    </div>
  );
}

function HealthMetric({ label, count, total, color, bg, icon }: any) {
  const percentage = Math.round((count / total) * 100) || 0;
  return (
    <div className="flex flex-col items-center justify-center border border-gray-100 rounded-xl p-4 bg-gray-50/50">
       <div className="relative w-24 h-24 flex items-center justify-center mb-2">
          <svg viewBox="0 0 36 36" className="w-full h-full absolute top-0 left-0 -rotate-90">
             <path
               className="text-gray-200"
               d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
               fill="none"
               stroke="currentColor"
               strokeWidth="4"
             />
             <path
               className={color}
               d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
               fill="none"
               stroke="currentColor"
               strokeWidth="4"
               strokeDasharray={`${percentage}, 100`}
             />
          </svg>
          <div className="flex flex-col items-center text-center">
             <span className="text-2xl font-semibold text-gray-900 leading-none">{count}</span>
          </div>
       </div>
       <div className="flex items-center gap-1.5 mt-2">
          <div className={`p-1.5 rounded-lg ${bg} shrink-0 hidden sm:block`}>
             {icon}
          </div>
          <div className="flex flex-col text-center sm:text-left">
            <span className="text-sm font-medium text-gray-700 leading-tight">{label}</span>
            <span className="text-xs text-gray-400 font-medium">{percentage}% of total</span>
          </div>
       </div>
    </div>
  );
}
