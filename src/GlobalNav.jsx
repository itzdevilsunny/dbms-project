import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Bell, Circle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const GlobalNav = () => {
  const [notifications, setNotifications] = useState([
    { id: 1, text: "New Match: Frontend Intern at TechCorp", read: false },
    { id: 2, text: "Application status updated to 'Reviewed'", read: false }
  ]);
  const [showNotifs, setShowNotifs] = useState(false);

  return (
    <nav className="sticky top-0 z-[100] w-full bg-[#050505]/80 backdrop-blur-md border-b border-gray-800 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Navigation Controls */}
        <div className="flex gap-4">
          <button 
            onClick={() => window.history.back()}
            className="p-2 rounded-xl bg-gray-900 border border-gray-800 hover:border-cyan-500/50 transition-all group cursor-pointer"
            title="Go Back"
          >
            <ChevronLeft size={20} className="group-hover:text-cyan-400" />
          </button>
          
          <button 
            onClick={() => window.history.forward()}
            className="p-2 rounded-xl bg-gray-900 border border-gray-800 hover:border-cyan-500/50 transition-all group cursor-pointer"
            title="Go Forward"
          >
            <ChevronRight size={20} className="group-hover:text-cyan-400" />
          </button>
        </div>

        {/* Center: Branding (Optional) */}
        <div className="hidden md:block font-bold tracking-tighter text-xl bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          SKILLSYNC
        </div>

        {/* Right: Notifications & Profile */}
        <div className="relative flex items-center gap-4">
          <button 
            onClick={() => setShowNotifs(!showNotifs)}
            className="relative p-2.5 rounded-xl bg-gray-900 border border-gray-800 hover:bg-gray-800 transition-all cursor-pointer"
          >
            <Bell size={20} className="text-white" />
            {notifications.some(n => !n.read) && (
              <span className="absolute top-2 right-2 w-2 h-2 bg-cyan-500 rounded-full animate-pulse" />
            )}
          </button>

          {/* Notification Dropdown */}
          <AnimatePresence>
            {showNotifs && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute top-14 right-0 w-80 bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl p-4 overflow-hidden text-white"
              >
                <h4 className="text-sm font-bold mb-4 px-2">Notifications</h4>
                <div className="space-y-2">
                  {notifications.map((n) => (
                    <div key={n.id} className="p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-xs cursor-pointer">
                      {n.text}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600" />
        </div>
      </div>
    </nav>
  );
};

export default GlobalNav;
