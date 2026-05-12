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
            <thead className="bg-[#F9FAFA] border-b border-gray-100 text-[10px] md:text-xs font-semibold text-gray-400 uppercase tracking-wider">
              <tr>
                <th className="px-4 md:px-6 py-4">Company</th>
                <th className="px-4 md:px-6 py-4 hidden sm:table-cell">Key Champion</th>
                <th className="px-4 md:px-6 py-4 hidden md:table-cell">Licenses</th>
                <th className="px-4 md:px-6 py-4 hidden lg:table-cell">Features</th>
                <th className="px-4 md:px-6 py-4 text-right">Engagement</th>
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
                  className="hover:bg-gray-50/50 transition-colors cursor-pointer text-xs md:text-sm"
                >
                  <td className="px-4 md:px-6 py-4 text-xs md:text-sm">
                     <div className="flex items-center gap-2 md:gap-3">
                       <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-gray-100 border border-gray-200 flex items-center justify-center shrink-0 hidden xs:flex">
                         <Building size={16} className="text-gray-500" />
                       </div>
                       <div className="min-w-0">
                         <div className="font-semibold text-gray-900 flex flex-wrap items-center gap-1 md:gap-2">
                           <span className="truncate">{customer.name}</span>
                         </div>
                         <div className="text-[10px] md:text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                           <span className={`px-1.5 py-0.5 rounded text-[8px] md:text-[10px] font-bold uppercase tracking-wide
                             ${customer.tier === 'Enterprise' ? 'bg-purple-100 text-purple-700' : 
                               customer.tier === 'Growth' ? 'bg-blue-100 text-blue-700' : 
                               'bg-gray-100 text-gray-600'}`
                           }>
                             {customer.tier}
                           </span>
                           <span className="hidden sm:inline">| MRR: ${customer.mrr.toLocaleString()}</span>
                         </div>
                       </div>
                     </div>
                  </td>
                  <td className="px-4 md:px-6 py-4 hidden sm:table-cell">
                     <div className="flex flex-col">
                        <span className="text-xs md:text-sm font-medium text-gray-900 flex items-center gap-1">
                          {customer.keyChampion.name}
                        </span>
                        <span className="text-[10px] md:text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                          <Briefcase size={10} /> {customer.keyChampion.role}
                        </span>
                     </div>
                  </td>
                  <td className="px-4 md:px-6 py-4 hidden md:table-cell">
                     <div className="flex items-center gap-3">
                       <div className="w-14">
                         <span className="text-xs md:text-sm font-semibold text-gray-900">{customer.productUsage.activeUsers}</span>
                         <span className="text-[10px] md:text-xs text-gray-400"> / {customer.productUsage.totalLicenses}</span>
                       </div>
                       <div className="flex-1 w-16 md:w-20 lg:w-24 h-1.5 bg-gray-100 rounded-full overflow-hidden">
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
                  <td className="px-4 md:px-6 py-4 hidden lg:table-cell">
                     <div className="text-xs md:text-sm font-medium text-gray-700">
                        {customer.productUsage.featuresAdopted} <span className="text-gray-400 font-normal text-xs">/ 10</span>
                     </div>
                  </td>
                  <td className="px-4 md:px-6 py-4 text-right">
                     <div className="inline-flex items-center gap-1 px-2 py-0.5 md:px-2.5 md:py-1 rounded-full text-[10px] md:text-xs font-medium border border-gray-200 bg-gray-50">
                       <Activity size={10} className={customer.engagementScore > 70 ? 'text-green-500' : customer.engagementScore > 40 ? 'text-yellow-500' : 'text-red-500'} />
                       {customer.engagementScore}
                     </div>
                  </td>
              {/* Added to close the map function */}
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
