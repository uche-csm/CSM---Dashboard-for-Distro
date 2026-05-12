import React, { useMemo, useState } from 'react';
import { MOCK_CUSTOMERS, Customer } from '../data/mockData';
import { motion } from 'framer-motion';
import { Users, Briefcase, Mail, Building, Activity } from 'lucide-react';
import AccountModal from './AccountModal';

export default function UsersAndProductView() {
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  const customers = useMemo(() => {
    return [...MOCK_CUSTOMERS].sort((a, b) => b.mrr - a.mrr);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
         <h2 className="text-xl font-semibold text-gray-900">Users & Product Usage</h2>
         <div className="flex gap-2">
            <span className="text-sm text-gray-500">Sorted by MRR</span>
         </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#F9FAFA] border-b border-gray-100 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Company</th>
                <th className="px-6 py-4">Key Champion</th>
                <th className="px-6 py-4">Licenses (Active/Total)</th>
                <th className="px-6 py-4">Features Used</th>
                <th className="px-6 py-4 text-right">Engagement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 border-t border-gray-100">
              {customers.map((customer, idx) => (
                <motion.tr 
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 < 1 ? idx * 0.05 : 0 }}
                  key={customer.id} 
                  onClick={() => setSelectedCustomer(customer)}
                  className="hover:bg-gray-50/50 transition-colors cursor-pointer"
                >
                  <td className="px-6 py-4">
                     <div className="flex items-center gap-3">
                       <div className="w-10 h-10 rounded-lg bg-gray-100 border border-gray-200 flex items-center justify-center shrink-0">
                         <Building size={18} className="text-gray-500" />
                       </div>
                       <div>
                         <div className="font-semibold text-gray-900 flex items-center gap-2">
                           {customer.name}
                           <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide
                             ${customer.tier === 'Enterprise' ? 'bg-purple-100 text-purple-700' : 
                               customer.tier === 'Growth' ? 'bg-blue-100 text-blue-700' : 
                               'bg-gray-100 text-gray-600'}`
                           }>
                             {customer.tier}
                           </span>
                         </div>
                         <div className="text-xs text-gray-500">MRR: ${customer.mrr.toLocaleString()}</div>
                       </div>
                     </div>
                  </td>
                  <td className="px-6 py-4">
                     <div className="flex flex-col">
                        <span className="text-sm font-medium text-gray-900 flex items-center gap-1">
                          {customer.keyChampion.name}
                        </span>
                        <span className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                          <Briefcase size={12} /> {customer.keyChampion.role}
                        </span>
                        <span className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                          <Mail size={12} /> {customer.keyChampion.email}
                        </span>
                     </div>
                  </td>
                  <td className="px-6 py-4">
                     <div className="flex items-center gap-3">
                       <div className="w-16">
                         <span className="text-sm font-semibold text-gray-900">{customer.productUsage.activeUsers}</span>
                         <span className="text-xs text-gray-400"> / {customer.productUsage.totalLicenses}</span>
                       </div>
                       <div className="flex-1 w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                         <div 
                           className={`h-full rounded-full ${
                             (customer.productUsage.activeUsers / customer.productUsage.totalLicenses) > 0.7 ? 'bg-green-500' :
                             (customer.productUsage.activeUsers / customer.productUsage.totalLicenses) > 0.4 ? 'bg-yellow-400' : 'bg-red-500'
                           }`}
                           style={{ width: `${(customer.productUsage.activeUsers / customer.productUsage.totalLicenses) * 100}%` }}
                         />
                       </div>
                     </div>
                  </td>
                  <td className="px-6 py-4">
                     <div className="text-sm font-medium text-gray-700">
                        {customer.productUsage.featuresAdopted} <span className="text-gray-400 font-normal text-xs">/ 10</span>
                     </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                     <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border border-gray-200 bg-gray-50">
                       <Activity size={12} className={customer.engagementScore > 70 ? 'text-green-500' : customer.engagementScore > 40 ? 'text-yellow-500' : 'text-red-500'} />
                       {customer.engagementScore}/100
                     </div>
                  </td>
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
