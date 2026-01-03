
import React, { useState } from 'react';
import { User, DriverProfile, RideStatus, Ride, BookingType } from '../types';
import { MOCK_DRIVER } from '../constants';
import { Car, User as UserIcon, Navigation, IndianRupee, Star, MapPin, Bell, Power, Settings, ShieldCheck, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface DriverDashboardProps {
  user: User;
  onLogout: () => void;
}

const DriverDashboard: React.FC<DriverDashboardProps> = ({ user, onLogout }) => {
  const driver = user as DriverProfile;
  const [isOnline, setIsOnline] = useState(false);
  const [activeTab, setActiveTab] = useState<'HOME' | 'EARNINGS' | 'RIDE_QUEUE' | 'VEHICLE'>('HOME');
  const [currentRide, setCurrentRide] = useState<Ride | null>(null);

  // Mock incoming request
  const incomingRequest: Partial<Ride> = {
    origin: 'Palam Vihar, Gurgaon',
    destination: 'Cyber Hub, Gurgaon',
    fare: 320,
    bookingType: BookingType.FULL
  };

  const handleAcceptRide = () => {
    setCurrentRide({
      id: 'R-D123',
      origin: incomingRequest.origin!,
      destination: incomingRequest.destination!,
      fare: incomingRequest.fare!,
      status: RideStatus.ACCEPTED,
      bookingType: incomingRequest.bookingType!,
      seatsBooked: 4,
      timestamp: new Date().toISOString()
    });
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col">
      {/* Driver Header */}
      <header className="p-6 bg-slate-800 border-b border-slate-700 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-3">
           <img src={driver.avatar} className="w-12 h-12 rounded-2xl object-cover border-2 border-slate-700" alt="Driver" />
           <div>
              <h1 className="font-bold text-lg leading-none">{driver.fullName}</h1>
              <div className="flex items-center gap-1 mt-1 text-slate-400 text-sm">
                 <Star size={12} className="text-yellow-500 fill-yellow-500" />
                 <span>{driver.rating} • {driver.totalRides} rides</span>
              </div>
           </div>
        </div>
        <div className="flex items-center gap-3">
           <div className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 ${isOnline ? 'bg-green-500/20 text-green-400 border border-green-500/50' : 'bg-red-500/20 text-red-400 border border-red-500/50'}`}>
              <div className={`w-2 h-2 rounded-full animate-pulse ${isOnline ? 'bg-green-400' : 'bg-red-400'}`} />
              {isOnline ? 'Online' : 'Offline'}
           </div>
           <button 
             onClick={() => setIsOnline(!isOnline)}
             className={`p-3 rounded-2xl transition-all ${isOnline ? 'bg-red-500 hover:bg-red-600' : 'bg-green-600 hover:bg-green-700'}`}
           >
              <Power size={20} />
           </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 p-6 space-y-6 overflow-y-auto">
        
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
           <div className="bg-slate-800 p-5 rounded-3xl border border-slate-700">
              <p className="text-slate-400 text-xs font-bold uppercase mb-2">Today's Earnings</p>
              <div className="flex items-center gap-1">
                 <IndianRupee size={20} className="text-green-500" />
                 <span className="text-2xl font-bold font-poppins">1,240</span>
              </div>
           </div>
           <div className="bg-slate-800 p-5 rounded-3xl border border-slate-700">
              <p className="text-slate-400 text-xs font-bold uppercase mb-2">Jobs Done</p>
              <div className="flex items-center gap-1">
                 <Navigation size={20} className="text-blue-500" />
                 <span className="text-2xl font-bold font-poppins">08</span>
              </div>
           </div>
        </div>

        {!isOnline && !currentRide && (
           <div className="bg-slate-800/50 border-2 border-dashed border-slate-700 p-12 rounded-3xl text-center">
              <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                 <Car size={40} className="text-slate-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">You are currently offline</h3>
              <p className="text-slate-400 text-sm">Switch online to start receiving ride requests in your area.</p>
           </div>
        )}

        {isOnline && !currentRide && (
           <motion.div 
             initial={{ scale: 0.9, opacity: 0 }}
             animate={{ scale: 1, opacity: 1 }}
             className="bg-[#138808] p-8 rounded-3xl relative overflow-hidden group"
           >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
                 <Navigation size={120} />
              </div>
              <h2 className="text-2xl font-bold mb-2">New Ride Request!</h2>
              <p className="text-green-100/80 text-sm mb-6">Shared ride request from nearby</p>
              
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 mb-6 border border-white/20">
                 <div className="flex items-start gap-4 mb-4">
                    <div className="flex flex-col items-center">
                       <div className="w-3 h-3 rounded-full border-2 border-white" />
                       <div className="w-0.5 h-6 bg-white/20 my-1" />
                       <div className="w-3 h-3 bg-white" />
                    </div>
                    <div className="flex-1 space-y-3">
                       <div>
                          <p className="text-[10px] text-green-200 uppercase font-bold">Pickup</p>
                          <p className="font-bold text-sm truncate">{incomingRequest.origin}</p>
                       </div>
                       <div>
                          <p className="text-[10px] text-green-200 uppercase font-bold">Drop</p>
                          <p className="font-bold text-sm truncate">{incomingRequest.destination}</p>
                       </div>
                    </div>
                    <div className="text-right">
                       <p className="text-2xl font-bold font-poppins">₹{incomingRequest.fare}</p>
                       <p className="text-[10px] text-green-200 uppercase font-bold">Est. Earnings</p>
                    </div>
                 </div>
              </div>

              <div className="flex gap-4">
                 <button className="flex-1 py-4 bg-white/20 hover:bg-white/30 text-white font-bold rounded-2xl transition-all">Reject</button>
                 <button 
                   onClick={handleAcceptRide}
                   className="flex-[2] py-4 bg-white text-[#138808] font-bold rounded-2xl shadow-xl shadow-green-900/40 hover:scale-105 transition-all"
                 >
                    Accept Ride
                 </button>
              </div>
           </motion.div>
        )}

        {currentRide && (
            <div className="bg-slate-800 rounded-3xl border border-slate-700 overflow-hidden">
               <div className="p-6 border-b border-slate-700 flex justify-between items-center">
                  <div className="flex items-center gap-3">
                     <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center">
                        <UserIcon size={20} />
                     </div>
                     <div>
                        <h4 className="font-bold">Rahul Malhotra</h4>
                        <p className="text-xs text-slate-400">Heading to Destination</p>
                     </div>
                  </div>
                  <button className="bg-blue-600 p-3 rounded-2xl hover:bg-blue-700">
                     <Bell size={18} />
                  </button>
               </div>
               <div className="p-6 space-y-6">
                  <div className="relative pl-6">
                     <div className="absolute left-0 top-1.5 bottom-1.5 w-0.5 bg-slate-700" />
                     <div className="mb-6 relative">
                        <div className="absolute -left-7 top-1 w-3 h-3 rounded-full border-2 border-blue-500 bg-slate-900" />
                        <p className="text-xs text-slate-500 font-bold uppercase">Pickup</p>
                        <p className="font-medium">{currentRide.origin}</p>
                     </div>
                     <div className="relative">
                        <div className="absolute -left-7 top-1 w-3 h-3 bg-blue-500" />
                        <p className="text-xs text-slate-500 font-bold uppercase">Destination</p>
                        <p className="font-medium">{currentRide.destination}</p>
                     </div>
                  </div>
                  
                  <div className="bg-slate-900/50 p-4 rounded-2xl border border-slate-700 flex items-center justify-between">
                     <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-slate-400">
                           <Car size={20} />
                        </div>
                        <div>
                           <p className="text-xs text-slate-500">Ride ID</p>
                           <p className="font-bold text-sm">#BRT-9921</p>
                        </div>
                     </div>
                     <div className="text-right">
                        <p className="text-xs text-slate-500">Payment</p>
                        <p className="font-bold text-sm text-green-400">Cash/UPI</p>
                     </div>
                  </div>

                  <div className="flex gap-4">
                     <button className="flex-1 py-4 bg-red-500/10 text-red-500 font-bold rounded-2xl border border-red-500/20">SOS</button>
                     <button className="flex-[3] py-4 bg-[#FF9933] text-white font-bold rounded-2xl shadow-xl shadow-orange-900/40">Complete Ride</button>
                  </div>
               </div>
            </div>
        )}

        {/* Vehicle Card */}
        <div className="bg-slate-800 p-6 rounded-3xl border border-slate-700 flex items-center justify-between">
            <div className="flex items-center gap-4">
                <div className="w-16 h-12 bg-slate-700 rounded-xl flex items-center justify-center text-slate-300">
                    <Car size={32} />
                </div>
                <div>
                    <h4 className="font-bold">{driver.vehicleRegNo}</h4>
                    <p className="text-xs text-slate-400">{driver.vehicleType} • {driver.availableSeats} Seats</p>
                </div>
            </div>
            <div className="flex items-center gap-1 text-green-400">
               <ShieldCheck size={16} />
               <span className="text-[10px] font-bold uppercase">Verified</span>
            </div>
        </div>

        {/* Secondary Navigation */}
        <div className="grid grid-cols-2 gap-4">
            <button className="bg-slate-800 p-6 rounded-3xl border border-slate-700 flex flex-col items-center gap-3 hover:bg-slate-700 transition-colors">
                <Settings className="text-slate-400" />
                <span className="font-bold text-sm">Profile Settings</span>
            </button>
            <button 
              onClick={onLogout}
              className="bg-slate-800 p-6 rounded-3xl border border-slate-700 flex flex-col items-center gap-3 hover:bg-red-500/20 group transition-colors"
            >
                <LogOut className="text-red-500 group-hover:scale-110 transition-transform" />
                <span className="font-bold text-sm text-red-400">Logout</span>
            </button>
        </div>

      </main>

      {/* Bottom Nav for Driver */}
      <nav className="bg-slate-800 border-t border-slate-700 p-6 flex justify-around items-center">
         <button className="text-blue-500"><Navigation size={28} /></button>
         <button className="text-slate-500"><IndianRupee size={28} /></button>
         <button className="text-slate-500"><Bell size={28} /></button>
         <button className="text-slate-500"><UserIcon size={28} /></button>
      </nav>
    </div>
  );
};

// Internal icons helper
const LogOut = ({ className }: { className?: string }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
);

export default DriverDashboard;
