
import React, { useState } from 'react';
import { User } from '../types';
import { ShieldCheck, Users, Car, LayoutDashboard, FileText, Settings, LogOut, CheckCircle, XCircle } from 'lucide-react';

interface AdminDashboardProps {
  user: User;
  onLogout: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ user, onLogout }) => {
  const [activeView, setActiveView] = useState<'OVERVIEW' | 'DRIVERS' | 'DOCS'>('OVERVIEW');

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Admin Sidebar */}
      <aside className="w-72 bg-slate-900 text-white flex flex-col p-6 sticky top-0 h-screen">
         <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-[#FF9933] rounded-xl flex items-center justify-center text-white">
                <ShieldCheck size={24} />
            </div>
            <h1 className="text-xl font-bold font-poppins">BharatCab Admin</h1>
         </div>

         <nav className="flex-1 space-y-2">
            {[
                { id: 'OVERVIEW', icon: LayoutDashboard, label: 'Overview' },
                { id: 'DRIVERS', icon: Users, label: 'Driver Verification' },
                { id: 'DOCS', icon: FileText, label: 'Complaints' },
                { id: 'SETTINGS', icon: Settings, label: 'App Settings' },
            ].map(item => (
                <button
                    key={item.id}
                    onClick={() => setActiveView(item.id as any)}
                    className={`w-full flex items-center gap-3 p-4 rounded-xl transition-all ${activeView === item.id ? 'bg-white/10 text-[#FF9933]' : 'hover:bg-white/5 text-slate-400'}`}
                >
                    <item.icon size={20} />
                    <span className="font-medium">{item.label}</span>
                </button>
            ))}
         </nav>

         <button 
           onClick={onLogout}
           className="mt-auto flex items-center gap-3 p-4 text-red-400 hover:bg-red-400/10 rounded-xl"
         >
            <LogOut size={20} />
            <span className="font-medium">Sign Out</span>
         </button>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-8">
         <header className="flex justify-between items-center mb-10">
            <h2 className="text-3xl font-bold font-poppins text-slate-800">
               {activeView === 'OVERVIEW' ? 'System Overview' : 'Verification Queue'}
            </h2>
            <div className="flex items-center gap-4">
               <div className="text-right">
                  <p className="font-bold text-slate-800">Administrator</p>
                  <p className="text-xs text-slate-500">Super User Role</p>
               </div>
               <img src="https://picsum.photos/seed/admin/200" className="w-12 h-12 rounded-full border-2 border-white shadow-md" alt="Admin" />
            </div>
         </header>

         {activeView === 'OVERVIEW' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                  <p className="text-slate-400 text-xs font-bold uppercase mb-2">Total Rides Today</p>
                  <p className="text-4xl font-bold font-poppins text-slate-800">14,821</p>
                  <div className="mt-4 flex items-center text-green-500 gap-1 text-sm font-bold">
                     <span>↑ 12.5%</span>
                     <span className="text-slate-400 font-normal">from yesterday</span>
                  </div>
               </div>
               <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                  <p className="text-slate-400 text-xs font-bold uppercase mb-2">Active Drivers</p>
                  <p className="text-4xl font-bold font-poppins text-slate-800">4,102</p>
                  <div className="mt-4 flex items-center text-slate-400 gap-1 text-sm">
                     <span>89% utilization rate</span>
                  </div>
               </div>
               <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                  <p className="text-slate-400 text-xs font-bold uppercase mb-2">Daily Revenue</p>
                  <p className="text-4xl font-bold font-poppins text-slate-800">₹4.2M</p>
                  <div className="mt-4 flex items-center text-green-500 gap-1 text-sm font-bold">
                     <span>↑ 8.2%</span>
                  </div>
               </div>
            </div>
         )}

         {activeView === 'DRIVERS' && (
            <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-200">
                        <tr>
                            <th className="p-6 font-bold text-slate-600">Driver</th>
                            <th className="p-6 font-bold text-slate-600">Vehicle Info</th>
                            <th className="p-6 font-bold text-slate-600">Documents</th>
                            <th className="p-6 font-bold text-slate-600 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {[1, 2, 3, 4, 5].map(i => (
                            <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                                <td className="p-6">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-slate-100 rounded-full" />
                                        <div>
                                            <p className="font-bold text-slate-800">Sanjay {i}</p>
                                            <p className="text-xs text-slate-500">+91 98XXX XXX{i}0</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="p-6">
                                    <p className="font-medium text-slate-700">Swift Dzire (Sedan)</p>
                                    <p className="text-xs text-slate-500 font-mono">DL 12 CV 990{i}</p>
                                </td>
                                <td className="p-6">
                                    <div className="flex gap-2">
                                        <span className="text-[10px] px-2 py-1 bg-blue-100 text-blue-700 rounded-md font-bold uppercase">License</span>
                                        <span className="text-[10px] px-2 py-1 bg-orange-100 text-orange-700 rounded-md font-bold uppercase">Insurance</span>
                                    </div>
                                </td>
                                <td className="p-6 text-right">
                                    <div className="flex justify-end gap-2">
                                        <button className="p-2 text-red-500 hover:bg-red-50 rounded-lg"><XCircle size={20} /></button>
                                        <button className="p-2 text-green-500 hover:bg-green-50 rounded-lg"><CheckCircle size={20} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
         )}
      </main>
    </div>
  );
};

export default AdminDashboard;
