import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  AlertTriangle, 
  FileBarChart, 
  UserCog, 
  Trash2, 
  CheckCircle2, 
  Activity,
  Home
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [pendingInternships, setPendingInternships] = useState([
    { id: 101, company: "TechCorp", title: "Frontend Intern", date: "2026-03-22" },
    { id: 102, company: "Unknown Startup", title: "Data Entry", date: "2026-03-23" }
  ]);

  return (
    <div className="min-h-screen bg-[#020202] text-white p-8 font-sans">
      
      {/* Home Navigation Button */}
      <button 
        onClick={() => navigate('/')} 
        className="mb-6 flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors"
      >
        <Home size={20} /> Back to Home
      </button>

      {/* Top Header: System Status */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-extrabold flex items-center gap-3">
            <ShieldCheck className="text-cyan-500" size={36} /> Admin Intelligence
          </h1>
          <p className="text-gray-500 mt-2">SkillSync System Integrity & Governance Dashboard</p>
        </div>
        <div className="flex gap-4 bg-gray-900/50 p-4 rounded-2xl border border-gray-800">
          <div className="flex items-center gap-2 px-3 border-r border-gray-800">
            <Activity size={16} className="text-green-500 animate-pulse" />
            <span className="text-xs font-mono">DB STATUS: OPTIMAL</span>
          </div>
          <div className="flex items-center gap-2 px-3">
            <UserCog size={16} className="text-purple-500" />
            <span className="text-xs font-mono">ACTIVE ADMIN: SUNNY</span>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Verification Queue (Core Functional Requirement 4.5) */}
        <section className="lg:col-span-3 space-y-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
             Internship Verification Queue
          </h2>
          <div className="space-y-4">
            {pendingInternships.map((job) => (
              <motion.div 
                key={job.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-6 rounded-2xl bg-gray-900/30 border border-gray-800 flex flex-col md:flex-row justify-between items-center group hover:border-cyan-500/30 transition-all"
              >
                <div>
                  <h3 className="font-bold text-lg">{job.title}</h3>
                  <p className="text-gray-500 text-sm">{job.company} • Posted {job.date}</p>
                </div>
                <div className="flex gap-3 mt-4 md:mt-0">
                  <button className="flex items-center gap-2 px-5 py-2 bg-green-500/10 text-green-500 rounded-xl hover:bg-green-500/20 transition-all border border-green-500/20">
                    <CheckCircle2 size={16} /> Approve
                  </button>
                  <button className="flex items-center gap-2 px-5 py-2 bg-red-500/10 text-red-500 rounded-xl hover:bg-red-500/20 transition-all border border-red-500/20">
                    <Trash2 size={16} /> Remove Fake
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Admin Tools & Analytics (Non-Functional Goal 5.0) */}
        <aside className="space-y-6">
          <div className="p-6 rounded-3xl bg-gradient-to-b from-gray-900 to-black border border-gray-800">
            <h3 className="font-bold mb-6 flex items-center gap-2 uppercase tracking-widest text-xs text-gray-400">
              <FileBarChart size={16} /> Reports & Logs
            </h3>
            <div className="space-y-4">
              <button className="w-full text-left p-3 rounded-xl hover:bg-white/5 transition-colors text-sm border border-transparent hover:border-gray-700">
                Generate Student Skill Report
              </button>
              <button className="w-full text-left p-3 rounded-xl hover:bg-white/5 transition-colors text-sm border border-transparent hover:border-gray-700">
                Audit Database Logs 
              </button>
              <button className="w-full text-left p-3 rounded-xl hover:bg-white/5 transition-colors text-sm border border-transparent hover:border-gray-700">
                System Usage Analytics
              </button>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-red-500/5 border border-red-500/10">
            <h3 className="font-bold mb-4 text-red-400 flex items-center gap-2 text-sm">
              <AlertTriangle size={16} /> Critical Alerts
            </h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Database storage is at 82%. Consider archiving applications from 2025.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default AdminDashboard;
