import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, DollarSign, Calendar, Filter, Zap } from 'lucide-react';
import GlobalNav from './GlobalNav';

const InternshipSearch = () => {
  const [searchQuery, setSearchQuery] = useState('');

  // Sample data representing the 'Internships' and 'Internship_Skills' join
  const internships = [
    {
      id: 1,
      title: "Frontend Developer Intern",
      company: "TechCorp Solutions",
      location: "Remote",
      stipend: "₹15,000/mo",
      match: 95,
      skills: ["React.js", "Tailwind CSS", "JavaScript"]
    },
    {
      id: 2,
      title: "Backend & Database Intern",
      company: "Urban AI Labs",
      location: "New Delhi",
      stipend: "₹18,000/mo",
      match: 65,
      skills: ["Node.js", "MySQL", "Python"]
    }
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      
      <main className="max-w-7xl mx-auto px-6 py-10">
        {/* Search & Filter Header */}
        <header className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Explore Internships</h2>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-3.5 text-gray-500" size={20} />
              <input 
                type="text"
                placeholder="Search by skills (e.g. React, Python)..."
                className="w-full bg-gray-900/50 border border-gray-800 rounded-2xl py-3.5 pl-12 pr-4 focus:outline-none focus:border-cyan-500/50 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-900 border border-gray-800 rounded-2xl hover:bg-gray-800 transition-all">
              <Filter size={18} /> Filters
            </button>
          </div>
        </header>

        {/* Results Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {internships.map((job) => (
            <motion.div 
              key={job.id}
              whileHover={{ y: -5 }}
              className="p-6 rounded-3xl bg-gray-900/30 border border-gray-800 hover:border-cyan-500/30 transition-all relative overflow-hidden group"
            >
              {/* Match Badge */}
              <div className="absolute top-6 right-6 flex flex-col items-end">
                <div className="flex items-center gap-1 text-cyan-400 font-mono text-sm font-bold">
                  <Zap size={14} fill="currentColor" /> {job.match}% Match
                </div>
                <div className="w-24 h-1 bg-gray-800 rounded-full mt-2 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${job.match}%` }}
                    className="h-full bg-cyan-500"
                  />
                </div>
              </div>

              <h3 className="text-xl font-bold mb-1">{job.title}</h3>
              <p className="text-gray-400 mb-6">{job.company}</p>

              <div className="grid grid-cols-2 gap-4 mb-8 text-sm text-gray-500">
                <div className="flex items-center gap-2"><MapPin size={16}/> {job.location}</div>
                <div className="flex items-center gap-2"><DollarSign size={16}/> {job.stipend}</div>
                <div className="flex items-center gap-2"><Calendar size={16}/> 3 Months</div>
              </div>

              <div className="flex flex-wrap gap-2 mb-8">
                {job.skills.map(skill => (
                  <span key={skill} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase tracking-wider text-gray-400">
                    {skill}
                  </span>
                ))}
              </div>

              <button className="w-full py-3 bg-white text-black font-bold rounded-xl hover:bg-cyan-400 transition-colors">
                Apply Now
              </button>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default InternshipSearch;
