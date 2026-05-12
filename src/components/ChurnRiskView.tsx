import React, { useMemo, useState } from 'react';
import { MOCK_CUSTOMERS, Customer } from '../data/mockData';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { AlertTriangle, TrendingDown } from 'lucide-react';
import AccountModal from './AccountModal';

const COLORS = ['#ef4444', '#f59e0b', '#8b5cf6', '#3b82f6', '#10b981'];

export default function ChurnRiskView() {
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  const churnData = useMemo(() => {
    const atRisk = MOCK_CUSTOMERS.filter(c => c.healthStatus === 'At-Risk');
    
    // Breakdown by reason
    const reasonsMap: Record<string, { count: number, mrrAtRisk: number }> = {};
    atRisk.forEach(c => {
      const reason = c.churnRiskReason || 'Unknown';
      if (!reasonsMap[reason]) reasonsMap[reason] = { count: 0, mrrAtRisk: 0 };
      reasonsMap[reason].count += 1;
      reasonsMap[reason].mrrAtRisk += c.mrr;
    });

    const totalReasons = atRisk.length;

    const reasonsPie = Object.entries(reasonsMap).map(([name, data]) => ({
      name: `${name} (${totalReasons > 0 ? Math.round((data.count / totalReasons) * 100) : 0}%)`,
      value: data.count,
      mrr: data.mrrAtRisk
    })).sort((a, b) => b.value - a.value);

    // Breakdown by tier
    const tierMap: Record<string, number> = { Enterprise: 0, Growth: 0, Starter: 0 };
    atRisk.forEach(c => {
      tierMap[c.tier] += c.mrr;
    });
    
    const tierBar = Object.entries(tierMap).map(([name, mrr]) => ({ name, mrr }));
    
    const totalMrrAtRisk = atRisk.reduce((sum, c) => sum + c.mrr, 0);

    return { 
      atRiskCustomers: atRisk.sort((a,b) => b.mrr - a.mrr), 
      reasonsPie, 
      tierBar,
      totalMrrAtRisk
    };
  }, []);

  const formatCurrency = (val: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
         <h2 className="text-xl font-semibold text-gray-900">Churn Risk Breakdown</h2>
         <div className="flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 bg-red-50 border border-red-100 text-red-700 rounded-lg font-medium text-xs md:text-sm">
           <AlertTriangle size={16} />
           <span className="whitespace-nowrap">MRR At Risk: {formatCurrency(churnData.totalMrrAtRisk)}</span>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl border border-gray-100 p-4 md:p-6 shadow-sm"
        >
          <h3 className="text-[10px] md:text-sm font-medium text-gray-500 mb-6 uppercase tracking-wider text-center">Main Reasons for Risk</h3>
          <div className="h-56 md:h-64">
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                 <Pie
                   data={churnData.reasonsPie}
                   cx="50%"
                   cy="50%"
                   innerRadius={50}
                   outerRadius={70}
                   paddingAngle={4}
                   dataKey="value"
                   animationDuration={1000}
                 >
                   {churnData.reasonsPie.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                   ))}
                 </Pie>
                 <Tooltip 
                   formatter={(value: number, name: string, props: any) => [`${value} Accounts (${formatCurrency(props.payload.mrr)} MRR)`, name]}
                   contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                 />
                 <Legend wrapperStyle={{fontSize: '10px'}} />
               </PieChart>
             </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl border border-gray-100 p-4 md:p-6 shadow-sm"
        >
          <h3 className="text-[10px] md:text-sm font-medium text-gray-500 mb-6 uppercase tracking-wider">MRR At Risk by Tier</h3>
          <div className="h-56 md:h-64">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={churnData.tierBar}>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                 <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 10}} dy={10} />
                 <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 10}} tickFormatter={(val) => `$${val/1000}k`} />
                 <Tooltip 
                   cursor={{fill: '#f3f4f6'}}
                   contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                   formatter={(value: number) => [formatCurrency(value), 'At-Risk MRR']}
                 />
                 <Bar dataKey="mrr" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={30} animationDuration={1000} />
               </BarChart>
             </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden mt-6">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
           <h3 className="text-gray-800 font-semibold flex items-center gap-2 text-sm md:text-base">
              <TrendingDown size={18} className="text-red-500" />
              Highest Value At-Risk Accounts
           </h3>
        </div>
        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-sm text-left text-gray-500">
            <thead className="text-[10px] md:text-xs text-gray-400 uppercase bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-4 md:px-6 py-3 font-medium">Customer</th>
                <th className="px-4 md:px-6 py-3 font-medium hidden sm:table-cell">Tier</th>
                <th className="px-4 md:px-6 py-3 font-medium">MRR Risk</th>
                <th className="px-4 md:px-6 py-4 hidden md:table-cell">Reason</th>
                <th className="px-4 md:px-6 py-3 font-medium hidden lg:table-cell">CSM</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {churnData.atRiskCustomers.slice(0, 10).map((customer, idx) => (
                <motion.tr 
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + (idx * 0.05) }}
                  key={customer.id} 
                  onClick={() => setSelectedCustomer(customer)}
                  className="hover:bg-gray-50/50 cursor-pointer transition-colors text-xs md:text-sm"
                >
                  <td className="px-4 md:px-6 py-4 font-medium text-gray-900 truncate max-w-[100px] md:max-w-none">{customer.name}</td>
                  <td className="px-4 md:px-6 py-4 hidden sm:table-cell">
                     <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wide ${customer.tier === 'Enterprise' ? 'bg-purple-100 text-purple-700' : customer.tier === 'Growth' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}>
                        {customer.tier}
                     </span>
                  </td>
                  <td className="px-4 md:px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-mono font-medium text-red-600">{formatCurrency(customer.mrr)}</span>
                      <span className="sm:hidden text-[10px] text-gray-400 mt-0.5">{customer.tier}</span>
                    </div>
                  </td>
                  <td className="px-4 md:px-6 py-4 hidden md:table-cell truncate max-w-[150px]">{customer.churnRiskReason}</td>
                  <td className="px-4 md:px-6 py-4 hidden lg:table-cell">{customer.csm}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      <AccountModal 
        customer={selectedCustomer} 
        onClose={() => setSelectedCustomer(null)} 
      />
    </motion.div>
  );
}
