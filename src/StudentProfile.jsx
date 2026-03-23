import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, GraduationCap, Code, FileText, Upload, Plus, Home, Briefcase, CheckCircle2, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const StudentProfile = () => {
  const navigate = useNavigate();
  const [skills, setSkills] = useState([
    { id: 1, name: 'React.js', level: 'Expert' },
    { id: 2, name: 'Node.js', level: 'Intermediate' },
    { id: 3, name: 'MySQL', level: 'Advanced' }
  ]);

  const [internships, setInternships] = useState([]);
  const [applyStatus, setApplyStatus] = useState({});

  useEffect(() => {
    fetch('http://localhost:5000/api/internships')
      .then(res => res.json())
      .then(data => {
         if(Array.isArray(data)) setInternships(data);
      })
      .catch(err => console.error("Error fetching internships:", err));
  }, []);

  const handleApply = async (internshipId) => {
    try {
      const response = await fetch('http://localhost:5000/api/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ student_id: 1, internship_id: internshipId }) // Defaulting to Sunny (ID: 1)
      });
      
      const data = await response.json();
      if (response.ok) {
        setApplyStatus(prev => ({ ...prev, [internshipId]: 'Applied' }));
      } else {
        setApplyStatus(prev => ({ ...prev, [internshipId]: data.error || 'Failed' }));
      }
    } catch (error) {
       setApplyStatus(prev => ({ ...prev, [internshipId]: 'Error' }));
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Navigation / Header Section */}
        <div className="flex items-center gap-6 p-8 rounded-3xl bg-gray-900/30 border border-gray-800 backdrop-blur-xl relative">
          <button 
            onClick={() => navigate('/')} 
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-cyan-400 transition-colors"
          >
            <Home size={20} />
          </button>

          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-3xl font-bold">
            SP
          </div>
          <div>
            <h1 className="text-3xl font-bold">Sunny Prasad</h1>
            <p className="text-gray-400 flex items-center gap-2 mt-1">
              <GraduationCap size={16} /> Dyal Singh College • Class of 2027
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Personal Info & Skills */}
          <div className="lg:col-span-1 space-y-6">
            <div className="p-6 rounded-3xl bg-gray-900/30 border border-gray-800">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <User size={18} className="text-cyan-400" /> Contact Info
              </h3>
              <div className="space-y-4 text-sm text-gray-400">
                <p className="flex items-center gap-3"><Mail size={14}/> sunny.p@example.com</p>
                <p className="flex items-center gap-3"><Code size={14}/> github.com/itzdevilsunny</p>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-gray-900/30 border border-gray-800">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold flex items-center gap-2">
                    <Code size={18} className="text-blue-400" /> Technical Skills
                  </h3>
                  <button className="text-cyan-400 hover:text-cyan-300"><Plus size={18} /></button>
                </div>
                <div className="space-y-4">
                  {skills.map((skill) => (
                    <div key={skill.id} className="group relative p-3 rounded-xl bg-gray-800/40 border border-gray-700">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium text-sm">{skill.name}</span>
                        <span className="text-[10px] font-mono px-2 py-0.5 bg-gray-900 rounded-full text-cyan-400 border border-gray-700">
                          {skill.level}
                        </span>
                      </div>
                      <div className="h-1 w-full bg-gray-900 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: skill.level === 'Expert' ? '95%' : skill.level === 'Advanced' ? '75%' : '50%' }}
                          className="h-full bg-gradient-to-r from-cyan-500 to-blue-600"
                        />
                      </div>
                    </div>
                  ))}
                </div>
            </div>
            
            <div className="p-6 rounded-3xl bg-gray-900/30 border border-gray-800 text-center hover:border-cyan-500/50 transition-colors cursor-pointer group">
                <Upload className="mx-auto mb-2 text-gray-500 group-hover:text-cyan-400 transition-colors" />
                <h3 className="font-bold text-sm mb-1">Upload Resume</h3>
                <p className="text-xs text-gray-500">PDF or DOCX max 5MB</p>
            </div>
          </div>

          {/* Right Column: Internship Board */}
          <div className="lg:col-span-2">
            <div className="p-8 rounded-3xl bg-gray-900/30 border border-gray-800 h-full">
              <h3 className="text-xl font-bold flex items-center gap-3 mb-8">
                <Briefcase className="text-cyan-500" /> Verified Internships
              </h3>

              {internships.length === 0 ? (
                <div className="text-center text-gray-500 py-12">No verified internships available at the moment.</div>
              ) : (
                <div className="space-y-4">
                  {internships.map((job) => (
                    <div key={job.internship_id} className="p-5 rounded-2xl bg-gray-800/40 border border-gray-700 hover:border-cyan-500/30 transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                      <div>
                        <h4 className="font-bold text-lg text-white">{job.title}</h4>
                        <p className="text-sm text-gray-400 mt-1">{job.location} • {job.duration} • ₹{job.stipend}/mo</p>
                      </div>
                      
                      {applyStatus[job.internship_id] === 'Applied' ? (
                        <span className="flex items-center gap-2 px-4 py-2 bg-green-500/10 text-green-400 rounded-xl text-sm font-medium border border-green-500/20">
                          <CheckCircle2 size={16} /> Applied
                        </span>
                      ) : applyStatus[job.internship_id] === 'Already applied!' ? (
                         <span className="flex items-center gap-2 px-4 py-2 bg-yellow-500/10 text-yellow-500 rounded-xl text-sm font-medium border border-yellow-500/20">
                          <AlertCircle size={16} /> Already Applied
                        </span>
                      ) : (
                        <button 
                          onClick={() => handleApply(job.internship_id)}
                          className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-medium transition-colors text-sm"
                        >
                          Apply Now
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;
