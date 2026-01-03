
import React, { useState } from 'react';
import { UserRole, User } from '../types';
import { COLORS, MOCK_USER, MOCK_DRIVER } from '../constants';
import { ArrowLeft, Phone, Mail, User as UserIcon, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

interface AuthPageProps {
  role: UserRole;
  onBack: () => void;
  onLogin: (user: User) => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ role, onBack, onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [step, setStep] = useState(1); // 1: Input Details, 2: OTP Verification
  const [mobile, setMobile] = useState('');

  const handleAction = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else {
      // Logic to pick correct mock user based on role
      if (role === 'CUSTOMER') onLogin(MOCK_USER);
      else if (role === 'DRIVER') onLogin(MOCK_DRIVER);
      else onLogin({ id: 'a1', fullName: 'System Admin', email: 'admin@bharatcab.in', mobile: '+91 0000000000', role: 'ADMIN' });
    }
  };

  const accentColor = role === 'CUSTOMER' ? '#FF9933' : role === 'DRIVER' ? '#138808' : '#000080';

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col p-6">
      <button onClick={onBack} className="p-2 w-fit mb-8 rounded-full hover:bg-slate-200 transition-colors">
        <ArrowLeft className="text-slate-600" />
      </button>

      <div className="max-w-md w-full mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold font-poppins text-slate-800 mb-2">
            {step === 1 ? (isLogin ? 'Welcome Back!' : 'Create Account') : 'Verify OTP'}
          </h1>
          <p className="text-slate-500">
            {step === 1 
              ? `Continue as a BharatCab ${role.toLowerCase()}` 
              : `We've sent a 4-digit code to ${mobile || '+91 98XXX XXX10'}`
            }
          </p>
        </div>

        <form onSubmit={handleAction} className="space-y-4">
          {step === 1 ? (
            <>
              {!isLogin && (
                <div className="relative">
                  <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    className="w-full bg-white border border-slate-200 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-offset-2 transition-all outline-none"
                    style={{ '--tw-ring-color': accentColor } as any}
                  />
                </div>
              )}
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">+91</div>
                <input
                  type="tel"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="Mobile Number"
                  className="w-full bg-white border border-slate-200 rounded-2xl py-4 pl-16 pr-4 focus:ring-2 focus:ring-offset-2 transition-all outline-none"
                  style={{ '--tw-ring-color': accentColor } as any}
                />
              </div>
              {!isLogin && (
                 <div className="relative">
                 <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                 <input
                   type="email"
                   required
                   placeholder="Email Address"
                   className="w-full bg-white border border-slate-200 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-offset-2 transition-all outline-none"
                   style={{ '--tw-ring-color': accentColor } as any}
                 />
               </div>
              )}
              {role === 'DRIVER' && !isLogin && (
                 <div className="p-4 bg-slate-100 rounded-2xl border border-slate-200 border-dashed">
                    <p className="text-xs text-slate-500 mb-2">Vehicle and identity documents will be requested in the next step.</p>
                 </div>
              )}
            </>
          ) : (
            <div className="flex gap-4 justify-between">
              {[1, 2, 3, 4].map((i) => (
                <input
                  key={i}
                  type="text"
                  maxLength={1}
                  className="w-full h-16 text-center text-2xl font-bold bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-offset-2 outline-none"
                  style={{ '--tw-ring-color': accentColor } as any}
                  autoFocus={i === 1}
                />
              ))}
            </div>
          )}

          <motion.button
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full py-4 text-white font-bold rounded-2xl shadow-lg transition-all"
            style={{ backgroundColor: accentColor }}
          >
            {step === 1 ? 'Get OTP' : 'Verify & Login'}
          </motion.button>
        </form>

        {step === 1 && (
          <div className="mt-8 text-center">
            <p className="text-slate-500 text-sm">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
              <button 
                onClick={() => setIsLogin(!isLogin)}
                className="ml-2 font-bold hover:underline"
                style={{ color: accentColor }}
              >
                {isLogin ? 'Register' : 'Login'}
              </button>
            </p>
          </div>
        )}

        {step === 2 && (
          <div className="mt-8 text-center">
            <button className="text-slate-500 text-sm font-medium hover:text-slate-800">
              Resend code in 00:29
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthPage;
