"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate a short network delay for realism
    setTimeout(() => {
      router.push("/dashboard");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#F5F8FA] flex items-center justify-center p-4">
      
      {/* --- BACKGROUND DECORATION --- */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-[#17C3D5] skew-y-[-2deg] origin-top-left z-0"></div>
      <div className="absolute top-10 right-10 w-64 h-64 bg-white/10 rounded-full blur-3xl z-0"></div>

      {/* --- LOGIN CARD --- */}
      <div className="relative z-10 w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden">
        
        {/* Header Section */}
        <div className="bg-white p-10 pb-0 text-center">
          <div className="inline-block p-3 rounded-full bg-[#17C3D5]/10 mb-4">
            <span className="text-4xl">🎈</span>
          </div>
          <h1 className="text-2xl font-serif font-black text-gray-800 tracking-tight">
            BLUE <span className="text-[#17C3D5]">WORLD RESORT</span>
          </h1>
          <p className="text-sm text-gray-400 mt-2 font-medium uppercase tracking-wider">
            Flight Operations Portal
          </p>
        </div>

        {/* Form Section */}
        <form onSubmit={handleLogin} className="p-10 pt-8 space-y-6">
          
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide ml-1">Email Address</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400 group-focus-within:text-[#17C3D5] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                </svg>
              </div>
              <input 
                type="text" 
                required 
                placeholder="admin@blueworld.com" 
                className="block w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 text-sm focus:outline-none focus:border-[#17C3D5] focus:ring-1 focus:ring-[#17C3D5] transition-all"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide ml-1">Password</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400 group-focus-within:text-[#17C3D5] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <input 
                type="password" 
                required 
                placeholder="••••••••" 
                className="block w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 text-sm focus:outline-none focus:border-[#17C3D5] focus:ring-1 focus:ring-[#17C3D5] transition-all"
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className={`w-full flex items-center justify-center py-4 px-6 border border-transparent text-sm font-bold rounded-xl text-white uppercase tracking-widest shadow-lg transition-all duration-300 ${isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#17C3D5] hover:bg-[#15b2c2] hover:shadow-[#17C3D5]/40 hover:-translate-y-1'}`}
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Accessing Dashboard...
              </span>
            ) : (
              "Sign In"
            )}
          </button>

          <div className="pt-4 text-center">
             <p className="text-xs text-gray-400">
               <span className="font-bold text-[#17C3D5]">Demo Mode:</span> You can enter any email or password.
             </p>
          </div>
        </form>

        <div className="bg-gray-50 px-10 py-6 border-t border-gray-100 flex justify-center">
            <Link href="/" className="text-xs font-bold text-gray-400 hover:text-[#17C3D5] transition-colors flex items-center gap-1">
                <span>←</span> Back to Home Website
            </Link>
        </div>
      </div>
    </div>
  );
}