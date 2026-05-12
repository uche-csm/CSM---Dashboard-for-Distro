import React, { useMemo } from 'react';
import { MOCK_CUSTOMERS } from '../data/mockData';
import { motion } from 'motion/react';
import { PieChart as RechartsPieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, LineChart, Line } from 'recharts';

const COLORS = ['#0B5C53', '#00D084', '#60A5FA', '#FBBF24', '#F87171'];

export default function AnalyticsView() {
  const mrrByTier = useMemo(() => {
    const data = {
      Enterprise: 0,
      Growth: 0,
      Starter: 0
    };
    MOCK_CUSTOMERS.forEach(c => data[c.tier] += c.mrr);
    return [
      { name: 'Enterprise', mrr: data.Enterprise },
      { name: 'Growth', mrr: data.Growth },
      { name: 'Starter', mrr: data.Starter },
    ];
  }, []);

  const healthByTier = useMemo(() => {
    const data = {
      Enterprise: { Healthy: 0, 'Needs Attention': 0, 'At-Risk': 0 },
      Growth: { Healthy: 0, 'Needs Attention': 0, 'At-Risk': 0 },
      Starter: { Healthy: 0, 'Needs Attention': 0, 'At-Risk': 0 }
    };
    MOCK_CUSTOMERS.forEach(c => {
       data[c.tier][c.healthStatus] += 1;
    });
    return [
      { name: 'Enterprise', ...data.Enterprise },
      { name: 'Growth', ...data.Growth },
      { name: 'Starter', ...data.Starter },
    ];
  }, []);

  const overallHealthPie = useMemo(() => {
    let healthy = 0;
    let attention = 0;
    let risk = 0;
    MOCK_CUSTOMERS.forEach(c => {
      if (c.healthStatus === 'Healthy') healthy++;
      else if (c.healthStatus === 'Needs Attention') attention++;
      else if (c.healthStatus === 'At-Risk') risk++;
    });
    const total = healthy + attention + risk;
    return [
      { name: `Healthy (${((healthy/total)*100).toFixed(0)}%)`, value: healthy, color: '#10b981' },
      { name: `Needs Attention (${((attention/total)*100).toFixed(0)}%)`, value: attention, color: '#f59e0b' },
      { name: `At-Risk (${((risk/total)*100).toFixed(0)}%)`, value: risk, color: '#ef4444' }
    ];
  }, []);

  // Mock engagement over time (last 6 months)
  const engagementOverTime = [
    { month: 'Oct', score: 65 },
    { month: 'Nov', score: 68 },
    { month: 'Dec', score: 72 },
    { month: 'Jan', score: 70 },
    { month: 'Feb', score: 75 },
    { month: 'Mar', score: 78 }
  ];

  const formatCurrency = (val: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumSignificantDigits: 3 }).format(val);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
         <h2 className="text-xl font-semibold text-gray-900">Analytics Overview</h2>
         <div className="flex gap-2">
            <select className="bg-white border border-gray-200 rounded-lg px-3 py-1.5 text-sm font-medium outline-none shadow-sm">
              <span className="text-gray-600">All Tiers</span>
            </select>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         {/* Overall Health Pie Chart */}
         <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm col-span-1"
         >
            <h3 className="text-sm font-medium text-gray-500 mb-2 uppercase tracking-wider text-center">Overall Customer Health</h3>
            <div className="h-64 flex items-center justify-center">
               <ResponsiveContainer width="100%" height="100%">
                 <RechartsPieChart>
                   <Pie
                     data={overallHealthPie}
                     cx="50%"
                     cy="50%"
                     innerRadius={60}
                     outerRadius={80}
                     paddingAngle={5}
                     dataKey="value"
                     animationDuration={1500}
                     animationBegin={0}
                   >
                     {overallHealthPie.map((entry, index) => (
                       <Cell key={`cell-${index}`} fill={entry.color} />
                     ))}
                   </Pie>
                   <Tooltip 
                     contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                   />
                   <Legend verticalAlign="bottom" height={36} iconType="circle" />
                 </RechartsPieChart>
               </ResponsiveContainer>
            </div>
         </motion.div>

         {/* MRR By Tier Chart */}
         <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm col-span-1 lg:col-span-2"
         >
            <h3 className="text-sm font-medium text-gray-500 mb-6 uppercase tracking-wider">MRR Distribution by Tier</h3>
            <div className="h-64">
               <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={mrrByTier}>
                   <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                   <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} dy={10} />
                   <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} tickFormatter={formatCurrency} />
                   <Tooltip 
                     cursor={{fill: '#f3f4f6'}}
                     contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                     formatter={(value: number) => [formatCurrency(value), 'MRR']}
                   />
                   <Bar dataKey="mrr" fill="#0B5C53" radius={[4, 4, 0, 0]} barSize={40} animationDuration={1500} />
                 </BarChart>
               </ResponsiveContainer>
            </div>
         </motion.div>

         {/* Health by Tier Stacked Bar */}
         <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm col-span-1 lg:col-span-1"
         >
            <h3 className="text-sm font-medium text-gray-500 mb-6 uppercase tracking-wider">Health Status by Tier</h3>
            <div className="h-64">
               <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={healthByTier}>
                   <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                   <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} dy={10} />
                   <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} />
                   <Tooltip cursor={{fill: '#f3f4f6'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                   <Legend wrapperStyle={{fontSize: '12px', paddingTop: '10px'}} iconType="circle" />
                   <Bar dataKey="Healthy" stackId="a" fill="#10b981" radius={[0, 0, 4, 4]} animationDuration={1500} />
                   <Bar dataKey="Needs Attention" stackId="a" fill="#f59e0b" animationDuration={1500} />
                   <Bar dataKey="At-Risk" stackId="a" fill="#ef4444" radius={[4, 4, 0, 0]} animationDuration={1500} />
                 </BarChart>
               </ResponsiveContainer>
            </div>
         </motion.div>

         {/* Engagement Trend */}
         <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm col-span-1 lg:col-span-2"
         >
            <h3 className="text-sm font-medium text-gray-500 mb-6 uppercase tracking-wider">Platform Engagement Trend (Last 6 Months)</h3>
            <div className="h-64 mt-4">
               <ResponsiveContainer width="100%" height="100%">
                 <LineChart data={engagementOverTime}>
                   <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                   <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} dy={10} />
                   <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} domain={[0, 100]} />
                   <Tooltip cursor={{stroke: '#ccc', strokeWidth: 1}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                   <Line type="monotone" dataKey="score" stroke="#00D084" strokeWidth={3} dot={{r: 4, fill: '#00D084', strokeWidth: 2, stroke: '#fff'}} activeDot={{r: 6}} animationDuration={2000} />
                 </LineChart>
               </ResponsiveContainer>
            </div>
         </motion.div>
      </div>
    </motion.div>
  );
}
