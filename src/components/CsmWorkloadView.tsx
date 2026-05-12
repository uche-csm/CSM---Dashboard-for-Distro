import React, { useMemo } from 'react';
import { MOCK_CUSTOMERS } from '../data/mockData';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export default function CsmWorkloadView() {

  const csmData = useMemo(() => {
    const csmsMap: Record<string, { accounts: number, mrr: number, atRisk: number, needsAttention: number, healthy: number }> = {};
    
    // Initialize map with all CSMs from the data
    const allCsms = Array.from(new Set(MOCK_CUSTOMERS.map(c => c.csm)));
    allCsms.forEach(csm => {
      csmsMap[csm] = { accounts: 0, mrr: 0, atRisk: 0, needsAttention: 0, healthy: 0 };
    });

    MOCK_CUSTOMERS.forEach(c => {
      const csm = c.csm;
      csmsMap[csm].accounts += 1;
      csmsMap[csm].mrr += c.mrr;
      if (c.healthStatus === 'At-Risk') csmsMap[csm].atRisk += 1;
      else if (c.healthStatus === 'Needs Attention') csmsMap[csm].needsAttention += 1;
      else csmsMap[csm].healthy += 1;
    });

    const csmArray = Object.entries(csmsMap).map(([name, data]) => ({
      name,
      ...data
    })).sort((a, b) => b.mrr - a.mrr);

    return csmArray;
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
         <h2 className="text-xl font-semibold text-gray-900">CSM Workload & Capacity</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm col-span-1 lg:col-span-2"
        >
          <h3 className="text-sm font-medium text-gray-500 mb-6 uppercase tracking-wider">Account Health by CSM</h3>
          <div className="h-72">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={csmData} layout="vertical" margin={{ left: 40, right: 20 }}>
                 <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#eee" />
                 <XAxis type="number" hide />
                 <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#4b5563', fontSize: 13, fontWeight: 500}} />
                 <Tooltip 
                   cursor={{fill: '#f3f4f6'}}
                   contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                 />
                 <Legend wrapperStyle={{fontSize: '12px', paddingTop: '10px'}} iconType="circle" />
                 <Bar dataKey="healthy" name="Healthy" stackId="a" fill="#10b981" animationDuration={1000} radius={[0, 0, 0, 0]} barSize={24} />
                 <Bar dataKey="needsAttention" name="Needs Attention" stackId="a" fill="#f59e0b" animationDuration={1000} />
                 <Bar dataKey="atRisk" name="At-Risk" stackId="a" fill="#ef4444" radius={[0, 4, 4, 0]} animationDuration={1000} />
               </BarChart>
             </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden mt-6">
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
           <h3 className="text-gray-800 font-semibold">Team Portfolio Summary</h3>
        </div>
        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-left">
            <thead className="bg-[#F9FAFA] border-b border-gray-100 text-[10px] md:text-xs font-semibold text-gray-400 uppercase tracking-wider">
              <tr>
                <th className="px-4 md:px-6 py-4">CSM Name</th>
                <th className="px-4 md:px-6 py-4">Accounts</th>
                <th className="px-4 md:px-6 py-4 hidden sm:table-cell">Managed MRR</th>
                <th className="px-4 md:px-6 py-4 hidden md:table-cell">At-Risk Ratio</th>
                <th className="px-4 md:px-6 py-4 text-right">Context</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 border-t border-gray-100">
              {csmData.map((csm, idx) => (
                <motion.tr 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + (idx * 0.1) }}
                  key={csm.name} 
                  className="hover:bg-gray-50/50 text-xs md:text-sm"
                >
                  <td className="px-4 md:px-6 py-4">
                     <div className="flex items-center gap-2 md:gap-3">
                       <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-[10px] md:text-xs shrink-0">
                         {csm.name.split(' ').map(n => n[0]).join('')}
                       </div>
                       <span className="font-semibold text-gray-900 truncate max-w-[80px] md:max-w-none">{csm.name}</span>
                     </div>
                  </td>
                  <td className="px-4 md:px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-gray-600 font-medium">{csm.accounts}</span>
                      <span className="sm:hidden text-[10px] text-gray-400 font-mono mt-0.5">{formatCurrency(csm.mrr)}</span>
                    </div>
                  </td>
                  <td className="px-4 md:px-6 py-4 font-mono font-medium text-gray-900 hidden sm:table-cell">{formatCurrency(csm.mrr)}</td>
                  <td className="px-4 md:px-6 py-4 hidden md:table-cell">
                     <div className="flex items-center gap-2">
                        <span className={`font-semibold ${csm.atRisk > 5 ? 'text-red-600' : 'text-gray-600'}`}>{csm.atRisk}</span>
                        <span className="text-gray-400 text-xs">/ {csm.accounts}</span>
                     </div>
                  </td>
                  <td className="px-4 md:px-6 py-4 text-right">
                     {csm.atRisk > 6 ? (
                       <span className="inline-flex items-center px-2 py-0.5 md:py-1 bg-red-50 text-red-700 text-[10px] md:text-xs font-medium rounded-md whitespace-nowrap">
                         Risk Load
                       </span>
                     ) : csm.accounts > 30 ? (
                       <span className="inline-flex items-center px-2 py-0.5 md:py-1 bg-yellow-50 text-yellow-700 text-[10px] md:text-xs font-medium rounded-md whitespace-nowrap">
                         High Vol
                       </span>
                     ) : (
                       <span className="inline-flex items-center px-2 py-0.5 md:py-1 bg-green-50 text-green-700 text-[10px] md:text-xs font-medium rounded-md whitespace-nowrap">
                         Balanced
                       </span>
                     )}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
