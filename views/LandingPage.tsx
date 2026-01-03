
import React from 'react';
import { UserRole } from '../types';
import { COLORS } from '../constants';
import { Car, User, ShieldCheck, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

interface LandingPageProps {
  onSelectRole: (role: UserRole) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onSelectRole }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF9933]/10 rounded-full blur-3xl -mr-32 -mt-32" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#138808]/10 rounded-full blur-3xl -ml-32 -mb-32" />

      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-12"
      >
        <div className="flex items-center justify-center mb-4">
          <div className="w-16 h-16 bg-[#000080] rounded-2xl flex items-center justify-center text-white shadow-xl shadow-[#000080]/20">
            <Car size={36} />
          </div>
        </div>
        <h1 className="text-4xl font-bold font-poppins text-slate-800 mb-2">BharatCab</h1>
        <p className="text-slate-500 font-medium">India's Most Trusted Ride App</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelectRole('CUSTOMER')}
          className="group p-8 bg-white border-2 border-slate-100 rounded-3xl shadow-sm hover:shadow-xl hover:border-[#FF9933] transition-all flex flex-col items-center text-center"
        >
          <div className="w-20 h-20 bg-[#FF9933]/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#FF9933] group-hover:text-white transition-colors text-[#FF9933]">
            <User size={40} />
          </div>
          <h2 className="text-2xl font-bold font-poppins text-slate-800 mb-2">I want a Ride</h2>
          <p className="text-slate-500">Book shared or full cabs at the best prices across Bharat.</p>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelectRole('DRIVER')}
          className="group p-8 bg-white border-2 border-slate-100 rounded-3xl shadow-sm hover:shadow-xl hover:border-[#138808] transition-all flex flex-col items-center text-center"
        >
          <div className="w-20 h-20 bg-[#138808]/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#138808] group-hover:text-white transition-colors text-[#138808]">
            <Car size={40} />
          </div>
          <h2 className="text-2xl font-bold font-poppins text-slate-800 mb-2">I am a Driver</h2>
          <p className="text-slate-500">Join our community, earn better, and drive your own way.</p>
        </motion.button>
      </div>

      <div className="mt-16 flex items-center gap-8 text-slate-400">
        <div className="flex items-center gap-2">
          <ShieldCheck size={20} />
          <span className="text-sm font-medium">Verified Drivers</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin size={20} />
          <span className="text-sm font-medium">Across India</span>
        </div>
      </div>
      
      <button 
        onClick={() => onSelectRole('ADMIN')}
        className="mt-8 text-slate-400 text-xs hover:text-slate-600 transition-colors"
      >
        Admin Portal
      </button>
    </div>
  );
};

export default LandingPage;
