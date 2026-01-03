
import React, { useState } from 'react';
import { User, BookingType, RideStatus, Ride } from '../types';
import { COLORS } from '../constants';
import { MapPin, Navigation, Search, User as UserIcon, History, CreditCard, MessageSquare, Menu, LogOut, X, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getSupportResponse } from '../services/geminiService';

interface CustomerDashboardProps {
  user: User;
  onLogout: () => void;
}

const CustomerDashboard: React.FC<CustomerDashboardProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState<'HOME' | 'HISTORY' | 'WALLET' | 'PROFILE' | 'SUPPORT'>('HOME');
  const [bookingType, setBookingType] = useState<BookingType>(BookingType.FULL);
  const [pickup, setPickup] = useState('My Current Location');
  const [drop, setDrop] = useState('');
  const [isBooking, setIsBooking] = useState(false);
  const [currentRide, setCurrentRide] = useState<Ride | null>(null);
  
  // AI Chat State
  const [chatMessages, setChatMessages] = useState<{role: 'user' | 'ai', text: string}[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleBooking = () => {
    setIsBooking(true);
    // Simulate booking flow
    setTimeout(() => {
      setCurrentRide({
        id: 'R-' + Math.random().toString(36).substr(2, 9),
        origin: pickup,
        destination: drop,
        fare: bookingType === BookingType.FULL ? 450 : 150,
        status: RideStatus.ACCEPTED,
        bookingType: bookingType,
        seatsBooked: bookingType === BookingType.SEAT ? 1 : 4,
        timestamp: new Date().toISOString(),
        otp: '4491'
      });
      setIsBooking(false);
    }, 2000);
  };

  const handleSendChat = async () => {
    if (!chatInput.trim()) return;
    const userMsg = chatInput;
    setChatInput('');
    setChatMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);
    
    const response = await getSupportResponse(userMsg);
    setIsTyping(false);
    setChatMessages(prev => [...prev, { role: 'ai', text: response || 'I am sorry, something went wrong.' }]);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row max-w-screen overflow-hidden">
      {/* Sidebar for Desktop */}
      <div className="hidden md:flex flex-col w-64 bg-[#000080] text-white p-6 h-screen sticky top-0">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-[#000080]">
            <Navigation size={24} />
          </div>
          <span className="text-xl font-bold font-poppins">BharatCab</span>
        </div>
        
        <nav className="flex-1 space-y-2">
            {[
                { id: 'HOME', icon: MapPin, label: 'Book Ride' },
                { id: 'HISTORY', icon: History, label: 'My Rides' },
                { id: 'WALLET', icon: CreditCard, label: 'Payments' },
                { id: 'SUPPORT', icon: MessageSquare, label: 'Support' },
                { id: 'PROFILE', icon: UserIcon, label: 'Profile' },
            ].map(item => (
                <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id as any)}
                    className={`w-full flex items-center gap-3 p-4 rounded-2xl transition-all ${activeTab === item.id ? 'bg-white text-[#000080]' : 'hover:bg-white/10'}`}
                >
                    <item.icon size={20} />
                    <span className="font-semibold">{item.label}</span>
                </button>
            ))}
        </nav>

        <button 
          onClick={onLogout}
          className="mt-auto flex items-center gap-3 p-4 hover:bg-red-500/20 rounded-2xl text-red-100 transition-all"
        >
          <LogOut size={20} />
          <span className="font-semibold">Logout</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col relative h-screen overflow-y-auto pb-24 md:pb-0">
        
        {/* Header - Mobile Only */}
        <header className="md:hidden flex items-center justify-between p-6 bg-white border-b sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#000080] rounded-xl flex items-center justify-center text-white">
              <Navigation size={20} />
            </div>
            <span className="text-xl font-bold font-poppins text-slate-800">BharatCab</span>
          </div>
          <img src={user.avatar} className="w-10 h-10 rounded-full border-2 border-white shadow-sm" alt="User" />
        </header>

        {/* Dynamic Content */}
        <main className="p-4 md:p-8">
          {activeTab === 'HOME' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                  <h2 className="text-2xl font-bold font-poppins text-slate-800 mb-6">Where to?</h2>
                  <div className="space-y-4 relative">
                    <div className="absolute left-6 top-10 bottom-10 w-0.5 bg-slate-100" />
                    <div className="flex items-center gap-4 relative z-10">
                      <div className="w-4 h-4 rounded-full border-4 border-[#138808] bg-white" />
                      <div className="flex-1">
                        <label className="text-[10px] uppercase font-bold text-slate-400 block ml-1">Pickup</label>
                        <input 
                          type="text" 
                          value={pickup}
                          onChange={(e) => setPickup(e.target.value)}
                          className="w-full py-2 bg-transparent text-slate-700 font-medium border-b border-slate-100 focus:border-[#FF9933] outline-none" 
                        />
                      </div>
                    </div>
                    <div className="flex items-center gap-4 relative z-10">
                      <div className="w-4 h-4 rounded-full border-4 border-[#FF9933] bg-white" />
                      <div className="flex-1">
                        <label className="text-[10px] uppercase font-bold text-slate-400 block ml-1">Drop-off</label>
                        <input 
                          type="text" 
                          placeholder="Enter destination"
                          value={drop}
                          onChange={(e) => setDrop(e.target.value)}
                          className="w-full py-2 bg-transparent text-slate-700 font-medium border-b border-slate-100 focus:border-[#FF9933] outline-none" 
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Ride Type</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <button 
                      onClick={() => setBookingType(BookingType.FULL)}
                      className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-start ${bookingType === BookingType.FULL ? 'border-[#FF9933] bg-[#FF9933]/5' : 'border-slate-100'}`}
                    >
                      <div className={`p-2 rounded-lg mb-2 ${bookingType === BookingType.FULL ? 'bg-[#FF9933] text-white' : 'bg-slate-100 text-slate-400'}`}>
                        <Car size={20} />
                      </div>
                      <span className="font-bold text-slate-800">Full Cab</span>
                      <span className="text-xs text-slate-500">Private & Fast</span>
                    </button>
                    <button 
                      onClick={() => setBookingType(BookingType.SEAT)}
                      className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-start ${bookingType === BookingType.SEAT ? 'border-[#138808] bg-[#138808]/5' : 'border-slate-100'}`}
                    >
                      <div className={`p-2 rounded-lg mb-2 ${bookingType === BookingType.SEAT ? 'bg-[#138808] text-white' : 'bg-slate-100 text-slate-400'}`}>
                        <UserIcon size={20} />
                      </div>
                      <span className="font-bold text-slate-800">Shared Seat</span>
                      <span className="text-xs text-slate-500">Save up to 60%</span>
                    </button>
                  </div>
                </div>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  disabled={!drop}
                  onClick={handleBooking}
                  className={`w-full py-4 text-white font-bold rounded-2xl shadow-xl transition-all ${!drop ? 'bg-slate-300 cursor-not-allowed' : 'bg-[#FF9933] hover:shadow-orange-200'}`}
                >
                  {isBooking ? 'Searching for drivers...' : `Confirm Booking`}
                </motion.button>
              </div>

              {/* Map Placeholder */}
              <div className="h-[400px] lg:h-full min-h-[400px] bg-slate-200 rounded-3xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/streets-v11/static/77.2090,28.6139,12/800x600?access_token=pk.xxx')] bg-cover bg-center">
                   {/* Simplified visual map grid for demo */}
                   <div className="absolute inset-0 bg-slate-900/10 backdrop-blur-[1px] flex items-center justify-center">
                     <div className="bg-white/90 p-4 rounded-2xl shadow-xl flex items-center gap-3">
                        <div className="animate-pulse w-3 h-3 bg-red-500 rounded-full" />
                        <span className="text-sm font-bold text-slate-800">Drivers nearby: 14</span>
                     </div>
                   </div>
                </div>
                {/* Visual feedback for a current ride */}
                <AnimatePresence>
                  {currentRide && (
                    <motion.div 
                      initial={{ y: 100 }}
                      animate={{ y: 0 }}
                      className="absolute bottom-4 left-4 right-4 bg-white p-6 rounded-2xl shadow-2xl border border-slate-100 z-20"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <p className="text-xs font-bold text-[#138808] uppercase">Ride In Progress</p>
                          <h4 className="text-xl font-bold font-poppins">DL 01 AB 1234</h4>
                          <p className="text-slate-500 text-sm">Driver: Rajesh Kumar • ⭐ 4.9</p>
                        </div>
                        <div className="bg-slate-100 p-2 rounded-xl text-center min-w-[60px]">
                           <p className="text-[10px] text-slate-400 uppercase font-bold">OTP</p>
                           <p className="text-lg font-bold text-[#000080]">{currentRide.otp}</p>
                        </div>
                      </div>
                      <div className="flex gap-3">
                         <button className="flex-1 py-3 bg-red-50 text-red-600 font-bold rounded-xl text-sm">SOS</button>
                         <button className="flex-1 py-3 bg-slate-100 text-slate-600 font-bold rounded-xl text-sm">Track</button>
                         <button className="flex-1 py-3 bg-[#000080] text-white font-bold rounded-xl text-sm">Call</button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          )}

          {activeTab === 'SUPPORT' && (
            <div className="max-w-2xl mx-auto h-[calc(100vh-160px)] flex flex-col">
               <div className="flex items-center gap-3 mb-6">
                 <div className="w-12 h-12 bg-[#000080] rounded-2xl flex items-center justify-center text-white">
                    <MessageSquare size={24} />
                 </div>
                 <div>
                    <h2 className="text-2xl font-bold font-poppins">BharatCab Sahayak</h2>
                    <p className="text-sm text-slate-500">AI Powered Support Assistance</p>
                 </div>
               </div>

               <div className="flex-1 bg-white rounded-3xl shadow-sm border border-slate-100 flex flex-col overflow-hidden">
                  <div className="flex-1 overflow-y-auto p-6 space-y-4">
                     {chatMessages.length === 0 && (
                        <div className="text-center py-10 opacity-50">
                           <Info className="mx-auto mb-2" size={32} />
                           <p>Ask me anything about your rides, payments or complaints.</p>
                        </div>
                     )}
                     {chatMessages.map((msg, idx) => (
                        <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                           <div className={`max-w-[80%] p-4 rounded-2xl ${msg.role === 'user' ? 'bg-[#000080] text-white rounded-tr-none' : 'bg-slate-100 text-slate-800 rounded-tl-none'}`}>
                              {msg.text}
                           </div>
                        </div>
                     ))}
                     {isTyping && (
                        <div className="flex justify-start">
                           <div className="bg-slate-100 p-4 rounded-2xl rounded-tl-none animate-pulse">Sahayak is thinking...</div>
                        </div>
                     )}
                  </div>

                  <div className="p-4 border-t border-slate-50 flex gap-2">
                     <input 
                        type="text" 
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        placeholder="Type your question..."
                        className="flex-1 bg-slate-50 border-none rounded-2xl px-6 py-3 outline-none"
                        onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                     />
                     <button 
                        onClick={handleSendChat}
                        className="bg-[#000080] text-white w-12 h-12 rounded-2xl flex items-center justify-center hover:bg-[#0000a0]"
                     >
                        <Navigation size={20} className="rotate-90" />
                     </button>
                  </div>
               </div>
            </div>
          )}

          {activeTab === 'HISTORY' && (
            <div className="max-w-4xl mx-auto">
               <h2 className="text-2xl font-bold font-poppins mb-6">Ride History</h2>
               <div className="space-y-4">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 flex flex-col md:flex-row gap-4 justify-between items-start">
                       <div className="flex gap-4">
                          <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400">
                             <History size={24} />
                          </div>
                          <div>
                             <h4 className="font-bold text-slate-800">Indira Gandhi Airport → Cyber City</h4>
                             <p className="text-sm text-slate-500">24 Oct, 2023 • 10:30 AM</p>
                             <div className="mt-2 flex gap-2">
                                <span className="text-[10px] px-2 py-0.5 bg-green-100 text-green-700 rounded-full font-bold uppercase tracking-wide">Completed</span>
                                <span className="text-[10px] px-2 py-0.5 bg-slate-100 text-slate-700 rounded-full font-bold uppercase tracking-wide">Sedan</span>
                             </div>
                          </div>
                       </div>
                       <div className="text-right flex md:flex-col items-center md:items-end justify-between w-full md:w-auto">
                          <p className="text-xl font-bold text-slate-800">₹{450 + i * 15}</p>
                          <button className="text-sm font-bold text-[#000080] hover:underline">View Receipt</button>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          )}
        </main>

        {/* Bottom Nav - Mobile Only */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 px-6 py-4 flex justify-between items-center z-50">
          {[
            { id: 'HOME', icon: MapPin },
            { id: 'HISTORY', icon: History },
            { id: 'SUPPORT', icon: MessageSquare },
            { id: 'PROFILE', icon: UserIcon },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`p-2 rounded-xl transition-all ${activeTab === item.id ? 'bg-[#000080] text-white' : 'text-slate-400'}`}
            >
              <item.icon size={24} />
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
};

// Helper Icon components
const Car = ({ size, className }: { size?: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
    <circle cx="7" cy="17" r="2" />
    <path d="M9 17h6" />
    <circle cx="17" cy="17" r="2" />
  </svg>
);

export default CustomerDashboard;
