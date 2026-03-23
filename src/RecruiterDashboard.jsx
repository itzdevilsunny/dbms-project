import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  PlusCircle, 
  Users, 
  CheckCircle, 
  XCircle, 
  Search,
  Filter,
  Home
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const RecruiterDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const navigate = useNavigate();

  // Mock data representing the "Internship Management" & "Applications" tables
  const applications = [
    { id: 1, name: "Yash Raj Kushwaha", skillMatch: "95%", role: "Full Stack Dev", status: "Pending" },
    { id: 2, name: "Sumit Kumar", skillMatch: "88%", role: "Backend Intern", status: "Reviewed" },
    { id: 3, name: "Sunny Prasad", skillMatch: "92%", role: "UI/UX Designer", status: "Accepted" },
  ];

  return (
    <div className="flex min-h-screen bg-[#0a0a0a] text-gray-100 font-sans">
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r border-gray-800 bg-[#0d0d0d] p-6 flex flex-col gap-8">
        <div className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent cursor-pointer" onClick={() => navigate('/')}>
          <span className="flex items-center gap-2"><Home size={20} className="text-cyan-400"/> SkillSync Pro</span>
        </div>
        
        <nav className="flex flex-col gap-2">
          {[
            { id: 'overview', icon: <LayoutDashboard size={20}/>, label: 'Dashboard' },
            { id: 'post', icon: <PlusCircle size={20}/>, label: 'Post Internship' },
            { id: 'candidates', icon: <Users size={20}/>, label: 'Match Candidates' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === item.id ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' : 'text-gray-500 hover:text-white'
              }`}
            >
              {item.icon} {item.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-10 overflow-y-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold">Recruiter Overview</h1>
            <p className="text-gray-500 mt-1">Manage your internship listings and applicant pipeline.</p>
          </div>
          <button className="bg-white text-black px-6 py-2.5 rounded-xl font-bold hover:bg-cyan-400 transition-colors">
            + New Listing
          </button>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="p-6 bg-gray-900/50 border border-gray-800 rounded-2xl backdrop-blur-sm">
            <p className="text-gray-400 text-sm">Active Internships</p>
            <h2 className="text-4xl font-bold mt-2">12</h2>
          </div>
          <div className="p-6 bg-gray-900/50 border border-gray-800 rounded-2xl backdrop-blur-sm">
            <p className="text-gray-400 text-sm">Total Applicants</p>
            <h2 className="text-4xl font-bold mt-2">458</h2>
          </div>
          <div className="p-6 bg-gray-900/50 border border-gray-800 rounded-2xl backdrop-blur-sm">
            <p className="text-gray-400 text-sm">Avg. Skill Match</p>
            <h2 className="text-4xl font-bold mt-2 text-cyan-400">84%</h2>
          </div>
        </div>

        {/* Applicant Table */}
        <div className="bg-gray-900/30 border border-gray-800 rounded-3xl overflow-hidden backdrop-blur-md">
          <div className="p-6 border-b border-gray-800 flex justify-between items-center">
            <h3 className="font-bold text-lg">Recent Applicants</h3>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 text-gray-500" size={16} />
                <input 
                  type="text" 
                  placeholder="Search students..." 
                  className="bg-gray-800/50 border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>
          </div>
          
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-500 text-sm uppercase tracking-wider">
                <th className="px-8 py-4 font-medium">Student Name</th>
                <th className="px-8 py-4 font-medium">Role</th>
                <th className="px-8 py-4 font-medium">Skill Match</th>
                <th className="px-8 py-4 font-medium">Status</th>
                <th className="px-8 py-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {applications.map((app) => (
                <tr key={app.id} className="hover:bg-white/5 transition-colors group">
                  <td className="px-8 py-5 font-medium">{app.name}</td>
                  <td className="px-8 py-5 text-gray-400">{app.role}</td>
                  <td className="px-8 py-5">
                    <span className="text-cyan-400 font-mono">{app.skillMatch}</span>
                  </td>
                  <td className="px-8 py-5">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      app.status === 'Accepted' ? 'bg-green-500/10 text-green-500' : 'bg-yellow-500/10 text-yellow-500'
                    }`}>
                      {app.status}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 hover:text-green-500 transition-colors"><CheckCircle size={18}/></button>
                      <button className="p-1.5 hover:text-red-500 transition-colors"><XCircle size={18}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default RecruiterDashboard;
