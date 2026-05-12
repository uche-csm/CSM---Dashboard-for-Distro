import React, { useMemo } from 'react';
import { MOCK_CUSTOMERS } from '../data/mockData';

export default function NpsView() {
  
  const npsData = useMemo(() => {
    let promoters = 0;
    let passives = 0;
    let detractors = 0;
    let totalResponses = 0;

    MOCK_CUSTOMERS.forEach(c => {
      if (c.npsScore !== null) {
        totalResponses++;
        if (c.npsScore >= 9) promoters++;
        else if (c.npsScore >= 7) passives++;
        else detractors++;
      }
    });

    const score = totalResponses > 0 ? Math.round(((promoters - detractors) / totalResponses) * 100) : 0;
    
    return { promoters, passives, detractors, totalResponses, score };
  }, []);

  const getGaugeColor = (score: number) => {
    if (score >= 50) return '#10b981'; // green
    if (score >= 0) return '#f59e0b'; // yellow
    return '#ef4444'; // red
  };

  const recentFeedback = MOCK_CUSTOMERS
     .filter(c => c.npsScore !== null)
     .sort((a, b) => new Date(b.lastActivity).getTime() - new Date(a.lastActivity).getTime())
     .slice(0, 5);

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6 px-1 md:px-0">Net Promoter Score (NPS)</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         <div className="bg-white rounded-xl border border-gray-100 p-6 md:p-8 shadow-sm col-span-1 flex flex-col items-center justify-center text-center">
            <h3 className="text-[10px] md:text-sm font-medium text-gray-500 mb-6 uppercase tracking-wider">Current Score</h3>
            
            <div className="relative w-32 h-32 md:w-48 md:h-48 flex items-center justify-center">
               <svg viewBox="0 0 36 36" className="w-full h-full absolute top-0 left-0">
                  <path
                    className="text-gray-100"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeDasharray="100, 100"
                  />
                  <path
                    style={{ color: getGaugeColor(npsData.score) }}
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeDasharray={`${(npsData.score + 100) / 2}, 100`}
                  />
               </svg>
               <div className="text-3xl md:text-5xl font-display font-bold text-gray-900">{npsData.score}</div>
            </div>
            
            <div className="text-xs md:text-sm text-gray-500 mt-4">Based on {npsData.totalResponses} recent responses</div>
         </div>

         <div className="bg-white rounded-xl border border-gray-100 p-5 md:p-6 shadow-sm col-span-1 lg:col-span-2">
            <h3 className="text-[10px] md:text-sm font-medium text-gray-500 mb-6 uppercase tracking-wider">Score Breakdown</h3>
            <div className="space-y-5 md:space-y-6 mt-4 md:mt-8">
               <BreakdownRow label="Promoters (9-10)" count={npsData.promoters} total={npsData.totalResponses} color="bg-green-500" />
               <BreakdownRow label="Passives (7-8)" count={npsData.passives} total={npsData.totalResponses} color="bg-yellow-400" />
               <BreakdownRow label="Detractors (0-6)" count={npsData.detractors} total={npsData.totalResponses} color="bg-red-500" />
            </div>
         </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm mt-6">
         <div className="p-4 md:p-6 border-b border-gray-100">
            <h3 className="text-gray-800 font-semibold text-sm md:text-base">Recent Feedback</h3>
         </div>
         <div className="divide-y divide-gray-50">
            {recentFeedback.map(fb => (
               <div key={fb.id} className="p-4 md:p-6 flex gap-3 md:gap-4">
                  <div className={`w-10 h-10 md:w-12 md:h-12 shrink-0 rounded-full flex items-center justify-center font-bold text-base md:text-lg ${fb.npsScore! >= 9 ? 'bg-green-100 text-green-700' : fb.npsScore! >= 7 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                     {fb.npsScore}
                  </div>
                  <div className="min-w-0">
                     <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="font-semibold text-gray-900 text-sm md:text-base truncate">{fb.name}</span>
                        <span className="text-[10px] md:text-sm text-gray-500 inline-block px-1.5 md:px-2 py-0.5 rounded-full bg-gray-100">{fb.tier}</span>
                     </div>
                     <p className="text-gray-600 text-xs md:text-sm mt-1 md:mt-2">
                       {fb.npsScore! >= 9 ? 
                         "The platform works beautifully for our tracking needs. Very happy with the enterprise support." : 
                         fb.npsScore! >= 7 ? 
                         "It's decent, but there are some feature gaps we are hoping to see addressed in Q3." : 
                         `We are facing challenges. ${fb.churnRiskReason || 'Poor implementation'}.`}
                     </p>
                  </div>
               </div>
            ))}
         </div>
      </div>
    </div>
  );
}

function BreakdownRow({ label, count, total, color }: any) {
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="font-medium text-gray-700">{label}</span>
        <span className="text-gray-500 font-medium">{pct}% ({count})</span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-2">
         <div className={`h-2 rounded-full ${color}`} style={{ width: `${pct}%` }}></div>
      </div>
    </div>
  )
}
