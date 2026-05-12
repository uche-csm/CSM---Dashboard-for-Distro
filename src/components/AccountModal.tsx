import React from 'react';
import { Customer } from '../data/mockData';
import { X, Building, User, Mail, Briefcase, Activity, AlertCircle, AlertTriangle, CheckCircle2, ChevronRight, MessageSquare, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface AccountModalProps {
  customer: Customer | null;
  onClose: () => void;
}

export default function AccountModal({ customer, onClose }: AccountModalProps) {
  if (!customer) return null;

  const formatCurrency = (val: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

  const getRecommendations = (c: Customer) => {
    if (c.healthStatus === 'Healthy') {
      return [
        "Reach out for a feature testimonial.",
        "Check readiness for an upsell or expansion.",
        "Invite them to the upcoming exclusive customer advisory board meeting."
      ];
    } else if (c.healthStatus === 'Needs Attention') {
      return [
        "Schedule a mid-cycle check-in call to review feature usage.",
        "Send them the latest playbook on best practices for feature adoption.",
        "Identify if the key champion needs additional training."
      ];
    } else {
      return [
        `Urgent: Address ${c.churnRiskReason || 'issues'} immediately.`,
        "Escalate to a Director-level sync with their executive sponsor.",
        "Offer a tailored re-implementation workshop to increase value realization."
      ];
    }
  };

  const getFeedback = (c: Customer) => {
    if (c.npsScore && c.npsScore >= 9) {
      return "Customer is highly satisfied. They appreciate the responsiveness of our support team and find the core platform very reliable.";
    } else if (c.npsScore && c.npsScore >= 7) {
      return "Customer generally likes the product but desires more specific reporting features and a smoother onboarding experience for new users.";
    } else if (c.npsScore !== null) {
      return `Customer is frustrated. Mentioned issues: ${c.churnRiskReason || 'General usability and missing features.'}`;
    }
    return "No recent NPS feedback. We need to reach out to gather sentiment.";
  };

  const recommendations = getRecommendations(customer);
  const feedback = getFeedback(customer);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex justify-end">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm"
        />
        
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="relative w-full max-w-md md:max-w-xl h-full bg-white shadow-2xl flex flex-col z-10"
        >
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-gray-100 border border-gray-200 flex items-center justify-center">
                <Building size={24} className="text-gray-500" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  {customer.name}
                  <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wide ${
                    customer.tier === 'Enterprise' ? 'bg-purple-100 text-purple-700' : 
                    customer.tier === 'Growth' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'
                  }`}>
                    {customer.tier}
                  </span>
                </h2>
                <div className="text-sm font-mono text-gray-500 mt-1">
                  ID: {customer.id} &bull; MRR: {formatCurrency(customer.mrr)}
                </div>
              </div>
            </div>
            <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors">
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-8">
             
            {/* Status Section */}
            <div className={`p-4 rounded-xl border ${
              customer.healthStatus === 'At-Risk' ? 'bg-red-50 border-red-100' :
              customer.healthStatus === 'Needs Attention' ? 'bg-yellow-50 border-yellow-100' : 'bg-green-50 border-green-100'
            }`}>
              <div className="flex items-start gap-3">
                <div className={`mt-0.5 ${
                  customer.healthStatus === 'At-Risk' ? 'text-red-500' :
                  customer.healthStatus === 'Needs Attention' ? 'text-yellow-500' : 'text-green-500'
                }`}>
                  {customer.healthStatus === 'At-Risk' ? <AlertCircle size={20} /> :
                   customer.healthStatus === 'Needs Attention' ? <AlertTriangle size={20} /> : <CheckCircle2 size={20} />}
                </div>
                <div className="flex-1">
                  <h3 className={`font-semibold mb-1 ${
                    customer.healthStatus === 'At-Risk' ? 'text-red-900' :
                    customer.healthStatus === 'Needs Attention' ? 'text-yellow-900' : 'text-green-900'
                  }`}>
                    Health Status: {customer.healthStatus}
                  </h3>
                  {customer.healthStatus === 'At-Risk' && (
                    <p className="text-sm text-red-700 mb-2">Primary Risk: {customer.churnRiskReason}</p>
                  )}
                  <div className="flex items-center gap-4 mt-3">
                    <div className="flex-1 bg-white/50 p-2 rounded-lg text-sm border border-black/5">
                      <span className="block text-gray-500 text-xs mb-0.5">Assigned CSM</span>
                      <span className="font-medium text-gray-900">{customer.csm}</span>
                    </div>
                    <div className="flex-1 bg-white/50 p-2 rounded-lg text-sm border border-black/5">
                      <span className="block text-gray-500 text-xs mb-0.5">Engagement Score</span>
                      <span className="font-medium text-gray-900 flex items-center gap-1">
                        <Activity size={14} /> {customer.engagementScore}/100
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Recommendations */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                 <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center">✨</span>
                 AI Recommended Actions
              </h3>
              <ul className="space-y-3">
                {recommendations.map((rec, i) => (
                  <li key={i} className="flex gap-3 text-sm text-gray-700 bg-gray-50 border border-gray-100 p-3 rounded-lg">
                    <ChevronRight size={16} className="text-gray-400 mt-0.5 shrink-0" />
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Customer Feedback Insight */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                 <MessageSquare size={18} className="text-gray-500" />
                 Recent Feedback Insight
              </h3>
              <div className="bg-white border border-gray-200 p-4 rounded-xl shadow-sm text-sm text-gray-700 leading-relaxed relative">
                 <div className="absolute top-4 right-4 text-xs font-bold px-2 py-1 rounded bg-gray-100 text-gray-600">
                   NPS: {customer.npsScore !== null ? customer.npsScore : 'N/A'}
                 </div>
                 <p className="pr-12">{feedback}</p>
              </div>
            </div>

            {/* Key Champion */}
            <div>
               <h3 className="font-semibold text-gray-900 mb-3">Key Champion</h3>
               <div className="bg-white border border-gray-200 rounded-xl p-4 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center tracking-wider font-bold">
                    {customer.keyChampion.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{customer.keyChampion.name}</div>
                    <div className="text-sm text-gray-500 flex items-center gap-1.5 mt-0.5">
                       <Briefcase size={14} /> {customer.keyChampion.role}
                    </div>
                    <div className="text-sm text-gray-500 flex items-center gap-1.5 mt-0.5">
                       <Mail size={14} /> {customer.keyChampion.email}
                    </div>
                  </div>
               </div>
            </div>

          </div>

          <div className="p-6 border-t border-gray-100 bg-gray-50 flex gap-3">
            <button className="flex-1 bg-white border border-gray-200 text-gray-700 font-medium py-2.5 rounded-lg hover:bg-gray-50 transition">
              View CRM Record
            </button>
            <button className="flex-1 bg-primary text-white font-medium py-2.5 rounded-lg shadow-sm hover:bg-primary/90 transition flex items-center justify-center gap-2">
              <Plus size={18} /> Log Activity
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
