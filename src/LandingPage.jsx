import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Target, Shield, Users, ArrowRight, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-cyan-500 selection:text-white">
      {/* Animated Background Gradients */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 blur-[120px] rounded-full" />
      </div>

      {/* Navigation */}
      <nav className="relative z-50 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          SkillSync
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
          <a href="#" className="hover:text-cyan-400 transition-colors">How it Works</a>
          <a href="#" className="hover:text-cyan-400 transition-colors">For Recruiters</a>
          <a href="#" className="hover:text-cyan-400 transition-colors">Find Internships</a>
        </div>
        <button className="px-6 py-2 bg-white text-black rounded-full font-semibold hover:bg-cyan-400 transition-all transform hover:scale-105">
          Get Started
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 pt-20 pb-32 px-6 text-center max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="px-4 py-1.5 rounded-full border border-gray-800 bg-gray-900/50 text-xs font-mono text-cyan-400 mb-6 inline-block">
            PROJECT BY HACKOPS CREW
          </span>
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight mb-8">
            Match Your <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">Skills</span> <br /> 
            to the Future.
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed">
            SkillSync is a database-driven ecosystem connecting talented students with top-tier internship opportunities through intelligent matching.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate('/student')}
              className="group px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl font-bold flex items-center justify-center gap-2 hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] transition-all"
            >
              Join as Student <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => navigate('/recruiter')}
              className="px-8 py-4 bg-gray-900 border border-gray-800 rounded-xl font-bold hover:bg-gray-800 transition-all"
            >
              For Companies
            </button>
          </div>
        </motion.div>
      </section>

      {/* Core Features - 3D Glass Cards */}
      <section className="relative z-10 py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { 
              icon: <Zap className="text-cyan-400" />, 
              title: "Smart Matching", 
              desc: "Our database queries align your specific proficiency levels with recruiter requirements perfectly." 
            },
            { 
              icon: <Shield className="text-purple-400" />, 
              title: "Verified Listings", 
              desc: "Admins maintain database integrity by verifying every posting and removing fake entries." 
            },
            { 
              icon: <Target className="text-blue-400" />, 
              title: "Career Tracking", 
              desc: "Manage your profile, track application statuses, and update your skills in real-time." 
            }
          ].map((feature, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl bg-gray-900/40 border border-gray-800 backdrop-blur-md hover:border-cyan-500/50 transition-all group"
            >
              <div className="w-12 h-12 rounded-2xl bg-gray-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer / Meta Data Section */}
      <footer className="relative z-10 py-12 border-t border-gray-900 text-center text-gray-500 text-sm">
        <p>© 2026 SkillSync • Developed by HackOps Crew</p>
        <div className="flex justify-center gap-4 mt-4">
          <span>Sunny Prasad</span>
          <span>•</span>
          <span>Yash Raj Kushwaha</span>
          <span>•</span>
          <span>Sumit Kumar</span>
        </div>
        <div className="mt-8">
          <button 
            onClick={() => navigate('/admin')}
            className="text-xs text-gray-600 hover:text-cyan-500 transition-colors"
          >
            Access Admin Intelligence Center
          </button>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
