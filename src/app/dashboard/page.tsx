"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link"; 

// --- ICONS ---
const HomeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" /></svg>;
const CalendarIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" /></svg>;
const UserIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" /></svg>;
const ChartIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" /></svg>;
const BellIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" /></svg>;
const SearchIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>;

// --- STAT ICONS ---
const BanknotesIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const TicketIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3M3.375 5.25c-.621 0-1.125.504-1.125 1.125v3.026a2.999 2.999 0 010 5.198v3.026c0 .621.504 1.125 1.125 1.125h17.25c.621 0 1.125-.504 1.125-1.125v-3.026a2.999 2.999 0 010-5.198V6.375c0-.621-.504-1.125-1.125-1.125H3.375z" /></svg>;
const UserGroupIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" /></svg>;
const SunIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" /></svg>;

// --- MOCK DATA ---
const STATS = [
  { 
    label: "Total Revenue", 
    value: "8.2M", 
    prefix: "PKR",
    change: "+12.5%", 
    isPositive: true, 
    icon: <BanknotesIcon />, 
    color: "from-emerald-400 to-teal-500", 
    shadow: "shadow-emerald-200",
    bg: "bg-emerald-50"
  },
  { 
    label: "Flights Booked", 
    value: "1,240", 
    prefix: "",
    change: "+8.1%", 
    isPositive: true, 
    icon: <TicketIcon />, 
    color: "from-blue-400 to-cyan-500", 
    shadow: "shadow-blue-200",
    bg: "bg-blue-50"
  },
  { 
    label: "Active Members", 
    value: "856", 
    prefix: "",
    change: "-2.4%", 
    isPositive: false, 
    icon: <UserGroupIcon />, 
    color: "from-purple-400 to-fuchsia-500", 
    shadow: "shadow-purple-200",
    bg: "bg-purple-50"
  },
  { 
    label: "Weather Rating", 
    value: "98%", 
    prefix: "",
    change: "Optimal", 
    isPositive: true, 
    icon: <SunIcon />, 
    color: "from-amber-400 to-orange-500", 
    shadow: "shadow-orange-200",
    bg: "bg-orange-50"
  },
];

const RECENT_BOOKINGS = [
  { id: "#BWR-9012", name: "Ali Khan", date: "Dec 12, 2025", slot: "10:00 AM", status: "Confirmed", amount: "15,000", type: "Non-Member" },
  { id: "#BWR-9011", name: "Sara Ahmed", date: "Dec 12, 2025", slot: "10:15 AM", status: "Pending", amount: "5,000", type: "Member" },
  { id: "#BWR-9010", name: "John Doe", date: "Dec 11, 2025", slot: "04:30 PM", status: "Cancelled", amount: "15,000", type: "Non-Member" },
  { id: "#BWR-9009", name: "Fatima Noor", date: "Dec 11, 2025", slot: "05:00 PM", status: "Confirmed", amount: "7,000", type: "Referral" },
  { id: "#BWR-9008", name: "Usman Zafar", date: "Dec 10, 2025", slot: "06:00 AM", status: "Confirmed", amount: "5,000", type: "Member" },
];

const CHART_DATA = [35, 52, 28, 65, 48, 42, 38];

const BAR_GRADIENTS = [
  "bg-gradient-to-t from-cyan-500 to-cyan-300",
  "bg-gradient-to-t from-sky-500 to-sky-300",
  "bg-gradient-to-t from-blue-500 to-blue-300",
  "bg-gradient-to-t from-indigo-500 to-indigo-300",
  "bg-gradient-to-t from-violet-500 to-violet-300",
  "bg-gradient-to-t from-fuchsia-500 to-fuchsia-300",
  "bg-gradient-to-t from-pink-500 to-pink-300"
];

export default function DashboardPage() {
  // --- STATE FOR LIVE SIMULATION ---
  const [windSpeed, setWindSpeed] = useState(4);
  
  useEffect(() => {
    // Updates wind speed every 3 seconds to random value between 3 and 12
    const interval = setInterval(() => {
        setWindSpeed(Math.floor(Math.random() * (12 - 3 + 1)) + 3);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Determine status based on random speed
  const weatherStatus = windSpeed > 8 ? "Wind Picking Up" : "Conditions Optimal";
  const weatherColor = windSpeed > 8 ? "bg-yellow-400" : "bg-emerald-400";
  const weatherShadow = windSpeed > 8 ? "shadow-[0_0_10px_#facc15]" : "shadow-[0_0_10px_#34d399]";


  return (
    <div className="flex h-screen bg-[#F5F8FA] font-sans text-gray-700">
      
      {/* --- SIDEBAR --- */}
      <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col justify-between">
        <div>
            {/* Logo */}
            <div className="h-20 flex items-center px-8 border-b border-gray-100">
                <span className="text-xl font-serif font-black tracking-tighter text-gray-900">
                    BLUE <span className="text-[#17C3D5]">WORLD RESORT</span>
                </span>
            </div>

            {/* Nav Links */}
            <nav className="p-4 space-y-2 mt-4">
                {/* Dashboard (Current Page) */}
                <div className="flex items-center gap-3 px-4 py-3 bg-[#17C3D5]/10 text-[#17C3D5] rounded-xl font-bold cursor-pointer transition-colors">
                    <HomeIcon />
                    <span>Dashboard</span>
                </div>

                {/* Bookings Link */}
                <Link href="/dashboard/bookings">
                    <div className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-gray-50 hover:text-gray-900 rounded-xl font-medium cursor-pointer transition-colors">
                        <CalendarIcon />
                        <span>Bookings</span>
                    </div>
                </Link>

                {/* Passengers Link */}
                <Link href="/dashboard/passengers">
                    <div className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-gray-50 hover:text-gray-900 rounded-xl font-medium cursor-pointer transition-colors">
                        <UserIcon />
                        <span>Passengers</span>
                    </div>
                </Link>

                {/* Analytics Link */}
                <Link href="/dashboard/analytics">
                    <div className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-gray-50 hover:text-gray-900 rounded-xl font-medium cursor-pointer transition-colors">
                        <ChartIcon />
                        <span>Analytics</span>
                    </div>
                </Link>
            </nav>
        </div>

        {/* User Profile Mini */}
        <div className="p-4 border-t border-gray-100">
            <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden flex items-center justify-center text-xl">
                    👨‍✈️
                </div>
                <div>
                    <p className="text-sm font-bold text-gray-900">Admin User</p>
                    <p className="text-xs text-gray-400">Manager</p>
                </div>
            </div>
        </div>
      </aside>

      {/* --- MAIN CONTENT --- */}
      <main className="flex-1 overflow-y-auto">
        
        {/* Header */}
        <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-8 sticky top-0 z-30">
            <h1 className="text-2xl font-serif font-bold text-gray-800">Flight Operations</h1>
            
            <div className="flex items-center gap-6">
                {/* Search Bar */}
                <div className="relative hidden md:block">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                        <SearchIcon />
                    </div>
                    <input 
                        type="text" 
                        placeholder="Search booking ID..." 
                        className="pl-10 pr-4 py-2 rounded-full border border-gray-200 text-sm focus:outline-none focus:border-[#17C3D5] w-64 bg-gray-50 focus:bg-white transition-all"
                    />
                </div>

                {/* Notifications */}
                <div className="relative cursor-pointer text-gray-500 hover:text-[#17C3D5] transition-colors">
                    <BellIcon />
                    <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                </div>
            </div>
        </header>

        <div className="p-8">
            
            {/* --- UNIQUE STATS GRID ("Prism Cards") --- */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {STATS.map((stat, idx) => (
                    <div 
                        key={idx} 
                        className="relative overflow-hidden bg-white p-6 rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-500 group border border-gray-100 hover:-translate-y-1"
                    >
                        {/* Decorative Background Blob */}
                        <div className={`absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br ${stat.color} opacity-20 blur-xl group-hover:scale-150 transition-transform duration-700`}></div>
                        
                        {/* Top Row: Icon & Change */}
                        <div className="relative z-10 flex justify-between items-start mb-6">
                            <div className={`w-12 h-12 rounded-2xl ${stat.bg} flex items-center justify-center text-[#17C3D5] shadow-inner border border-white`}>
                                {stat.icon}
                            </div>
                            <span className={`text-[10px] font-bold px-2 py-1 rounded-full border ${stat.isPositive ? 'bg-green-50 text-green-600 border-green-100' : 'bg-red-50 text-red-600 border-red-100'}`}>
                                {stat.change}
                            </span>
                        </div>

                        {/* Bottom Row: Stats */}
                        <div className="relative z-10">
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
                            <div className="flex items-baseline gap-1">
                                {stat.prefix && <span className="text-sm font-medium text-gray-400">{stat.prefix}</span>}
                                <h3 className="text-4xl font-serif font-black text-gray-800 tracking-tight group-hover:scale-105 transition-transform origin-left duration-300">
                                    {stat.value}
                                </h3>
                            </div>
                        </div>

                        {/* Bottom Glow Line */}
                        <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${stat.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* RECENT BOOKINGS TABLE */}
                <div className="lg:col-span-2 bg-white rounded-[2rem] border border-gray-100 shadow-sm p-8">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-xl font-bold text-gray-800">Recent Bookings</h2>
                        <button className="text-xs font-bold text-[#17C3D5] uppercase tracking-wider hover:underline">View All</button>
                    </div>
                    
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="text-left text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100">
                                    <th className="pb-4 pl-2">ID</th>
                                    <th className="pb-4">Passenger</th>
                                    <th className="pb-4">Schedule</th>
                                    <th className="pb-4">Type</th>
                                    <th className="pb-4">Status</th>
                                    <th className="pb-4 text-right pr-2">Amount</th>
                                </tr>
                            </thead>
                            <tbody className="text-sm">
                                {RECENT_BOOKINGS.map((booking, idx) => (
                                    <tr key={idx} className="group hover:bg-gray-50/80 transition-colors">
                                        <td className="py-5 pl-2 font-mono text-xs text-gray-400 font-bold">{booking.id}</td>
                                        <td className="py-5">
                                            <div className="font-bold text-gray-800">{booking.name}</div>
                                        </td>
                                        <td className="py-5 text-gray-500 text-xs font-medium">
                                            <div className="flex flex-col">
                                                <span>{booking.date}</span>
                                                <span className="opacity-60">{booking.slot}</span>
                                            </div>
                                        </td>
                                        <td className="py-5">
                                            <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded-md border ${
                                                booking.type === 'Member' ? 'bg-purple-50 text-purple-600 border-purple-100' :
                                                booking.type === 'Referral' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                                                'bg-gray-50 text-gray-600 border-gray-200'
                                            }`}>
                                                {booking.type}
                                            </span>
                                        </td>
                                        <td className="py-5">
                                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] uppercase font-bold ${
                                                booking.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-700' :
                                                booking.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                                                'bg-red-100 text-red-700'
                                            }`}>
                                                {/* --- ANIMATED DOT WITH GLOW --- */}
                                                <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                                                    booking.status === 'Confirmed' ? 'bg-emerald-500 shadow-[0_0_6px_#10b981]' :
                                                    booking.status === 'Pending' ? 'bg-yellow-500 shadow-[0_0_6px_#eab308]' :
                                                    'bg-red-500 shadow-[0_0_6px_#ef4444]'
                                                }`}></span>
                                                {booking.status}
                                            </span>
                                        </td>
                                        <td className="py-5 text-right pr-2 font-mono font-bold text-gray-700">{booking.amount}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* RIGHT COLUMN: WEATHER & ACTIVITY */}
                <div className="space-y-8">
                    
                    {/* --- LIVE WEATHER WIDGET (DYNAMIC NOW) --- */}
                    <div className="bg-gradient-to-br from-[#17C3D5] via-cyan-500 to-blue-600 rounded-[2rem] p-8 text-white shadow-xl shadow-cyan-200/50 relative overflow-hidden group">
                        {/* Animated overlay blobs */}
                        <div className="absolute top-[-50%] right-[-50%] w-64 h-64 bg-white/10 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-700"></div>
                        <div className="absolute bottom-[-30%] left-[-30%] w-48 h-48 bg-teal-300/20 rounded-full blur-2xl"></div>
                        
                        <div className="relative z-10">
                            <h3 className="font-bold text-xs uppercase tracking-widest opacity-80 mb-6 border-b border-white/20 pb-2">Live Flight Conditions</h3>
                            <div className="flex items-baseline gap-3 mb-6">
                                {/* DYNAMIC VALUE HERE */}
                                <span className="text-7xl font-serif font-bold transition-all duration-300">{windSpeed}</span>
                                <span className="text-xl font-medium opacity-80">km/h</span>
                            </div>
                            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md rounded-xl p-3 w-full border border-white/10 shadow-sm">
                                <div className={`w-8 h-8 rounded-full bg-white/20 flex items-center justify-center border border-white/30`}>
                                    <span className={`w-2 h-2 rounded-full animate-pulse transition-colors duration-300 ${weatherColor} ${weatherShadow}`}></span>
                                </div>
                                <div>
                                    <span className="block text-xs font-bold uppercase tracking-wide opacity-80">Status</span>
                                    {/* DYNAMIC TEXT HERE */}
                                    <span className="text-sm font-bold">{weatherStatus}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Weekly Traffic Chart */}
                    <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm p-8 h-80 flex flex-col">
                        <div className="flex justify-between items-end mb-6">
                            <h3 className="font-bold text-gray-800 text-lg">Weekly Traffic</h3>
                            <span className="text-xs font-bold text-gray-400 bg-gray-100 px-2 py-1 rounded-md">Last 7 Days</span>
                        </div>
                        
                        {/* Chart Container */}
                        <div className="flex-1 flex items-end justify-between gap-3">
                            {['M','T','W','T','F','S','S'].map((day, i) => {
                                const val = CHART_DATA[i];
                                const gradient = BAR_GRADIENTS[i % BAR_GRADIENTS.length];
                                
                                return (
                                    <div key={i} className="flex flex-col items-center gap-3 w-full h-full justify-end group cursor-pointer">
                                        <div className="relative w-full h-full flex items-end">
                                            <div 
                                                className={`w-full ${gradient} rounded-t-xl relative group-hover:brightness-110 transition-all duration-500 ease-out shadow-sm group-hover:shadow-md group-hover:-translate-y-1`}
                                                style={{ height: `${val + 10}%` }}
                                            >
                                                {/* Tooltip */}
                                                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] font-bold px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 whitespace-nowrap shadow-xl z-20">
                                                    {val} Pax
                                                    <div className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45"></div>
                                                </div>
                                            </div>
                                        </div>
                                        <span className="text-[10px] font-bold text-gray-400 uppercase">{day}</span>
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                </div>
            </div>
        </div>
      </main>
    </div>
  );
}