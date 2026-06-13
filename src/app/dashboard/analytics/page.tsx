"use client";

import React, { useState } from "react";
import Link from "next/link";
// 1. IMPORT RECHARTS COMPONENTS
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";

// --- MOCK DATA ---
const REVENUE_DATA = [
  { month: "Jan", thisYear: 4000000, lastYear: 2400000 },
  { month: "Feb", thisYear: 3000000, lastYear: 1398000 },
  { month: "Mar", thisYear: 2000000, lastYear: 9800000 },
  { month: "Apr", thisYear: 2780000, lastYear: 3908000 },
  { month: "May", thisYear: 1890000, lastYear: 4800000 },
  { month: "Jun", thisYear: 2390000, lastYear: 3800000 },
  { month: "Jul", thisYear: 3490000, lastYear: 4300000 },
  { month: "Aug", thisYear: 4200000, lastYear: 5100000 },
  { month: "Sep", thisYear: 5600000, lastYear: 4200000 },
  { month: "Oct", thisYear: 6900000, lastYear: 5300000 },
  { month: "Nov", thisYear: 7500000, lastYear: 6100000 },
  { month: "Dec", thisYear: 8900000, lastYear: 7200000 },
];

const MEMBERSHIP_DATA = [
  { name: "Members", value: 60 },
  { name: "Referrals", value: 25 },
  { name: "Non-Members", value: 15 },
];

const PIE_COLORS = ["#17C3D5", "#818cf8", "#f472b6"];

// --- ICONS (NAVIGATION & UI) ---
const HomeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" /></svg>;
const CalendarIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" /></svg>;
const UserIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" /></svg>;
const ChartIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" /></svg>;
const SearchIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>;
const DownloadIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" /></svg>;

// --- NEW KPI ICONS (Replacing Emojis) ---
const TrendingUpIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" /></svg>;
const UserGroupIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" /></svg>;
const ArrowPathIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" /></svg>;
const DiamondIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-2.25-1.313M21 7.5v2.25m0-2.25l-2.25 1.313M3 7.5l2.25-1.313M3 7.5l2.25 1.313M3 7.5v2.25m9 3l2.25-1.313M12 12.75l-2.25-1.313M12 12.75V15m0 6.75l2.25-1.313M12 21.75V19.5m0 2.25l-2.25-1.313m0-16.875L12 2.25l2.25 1.313M21 14.25v2.25l-2.25 1.313m-13.5 0L3 16.5v-2.25" /></svg>;


const ANALYTICS_STATS = [
  { label: "Net Revenue", value: "PKR 12.4M", change: "+18.2%", isPositive: true, icon: <TrendingUpIcon />, color: "from-emerald-400 to-teal-500", bg: "bg-emerald-50" },
  { label: "Avg. Occupancy", value: "88%", change: "+5.4%", isPositive: true, icon: <UserGroupIcon />, color: "from-blue-400 to-cyan-500", bg: "bg-blue-50" },
  { label: "Refund Rate", value: "2.1%", change: "-0.5%", isPositive: true, icon: <ArrowPathIcon />, color: "from-purple-400 to-fuchsia-500", bg: "bg-purple-50" },
  { label: "Customer LTV", value: "PKR 45k", change: "+12%", isPositive: true, icon: <DiamondIcon />, color: "from-amber-400 to-orange-500", bg: "bg-orange-50" },
];

// Flight Data formatted for Recharts
const FLIGHT_PERFORMANCE = [
  { time: "Sunrise (06:00 AM)", shortTime: "06:00 AM", label: "Sunrise", bookings: 450, fill: "#fbbf24" }, // Amber
  { time: "Morning (10:00 AM)", shortTime: "10:00 AM", label: "Morning", bookings: 320, fill: "#38bdf8" }, // Sky
  { time: "Afternoon (02:00 PM)", shortTime: "02:00 PM", label: "Afternoon", bookings: 210, fill: "#60a5fa" }, // Blue
  { time: "Sunset (05:00 PM)", shortTime: "05:00 PM", label: "Sunset", bookings: 440, fill: "#fb923c" }, // Orange
];

// --- UTILS ---
const formatCurrency = (value: number): string => {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `${(value / 1000).toFixed(0)}k`;
  return value.toString();
};

// --- CUSTOM TOOLTIPS ---
const RevenueTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-4 rounded-xl shadow-xl border border-gray-100">
        <p className="text-sm font-bold text-gray-800 mb-2">{label}</p>
        <div className="space-y-1">
          <p className="text-xs font-medium text-[#17C3D5]">
            This Year: <span className="font-bold">PKR {formatCurrency(payload[0].value)}</span>
          </p>
          <p className="text-xs font-medium text-gray-400">
            Last Year: <span className="font-bold">PKR {formatCurrency(payload[1].value)}</span>
          </p>
        </div>
      </div>
    );
  }
  return null;
};

const PieTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-900 text-white px-3 py-2 rounded-lg text-xs font-bold shadow-xl">
        {payload[0].name}: {payload[0].value}%
      </div>
    );
  }
  return null;
};

// Tooltip specifically for the Flight Bar Chart
const CustomBarTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-100">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">{data.time}</p>
          <p className="text-lg font-bold text-gray-800">
            {payload[0].value} <span className="text-xs font-normal text-gray-500">Bookings</span>
          </p>
        </div>
      );
    }
    return null;
  };

export default function AnalyticsPage() {
  const [period, setPeriod] = useState("This Year");

  return (
    <div className="flex h-screen bg-[#F5F8FA] font-sans text-gray-700">
      
      {/* --- SIDEBAR --- */}
      <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col justify-between">
        <div>
            <div className="h-20 flex items-center px-8 border-b border-gray-100">
                <span className="text-xl font-serif font-black tracking-tighter text-gray-900">
                    BLUE <span className="text-[#17C3D5]">WORLD RESORT</span>
                </span>
            </div>

            <nav className="p-4 space-y-2 mt-4">
                <Link href="/dashboard">
                    <div className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-gray-50 hover:text-gray-900 rounded-xl font-medium cursor-pointer transition-colors">
                        <HomeIcon />
                        <span>Dashboard</span>
                    </div>
                </Link>
                <Link href="/dashboard/bookings">
                    <div className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-gray-50 hover:text-gray-900 rounded-xl font-medium cursor-pointer transition-colors">
                        <CalendarIcon />
                        <span>Bookings</span>
                    </div>
                </Link>
                <Link href="/dashboard/passengers">
                    <div className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-gray-50 hover:text-gray-900 rounded-xl font-medium cursor-pointer transition-colors">
                        <UserIcon />
                        <span>Passengers</span>
                    </div>
                </Link>
                {/* ACTIVE TAB: ANALYTICS */}
                <div className="flex items-center gap-3 px-4 py-3 bg-[#17C3D5]/10 text-[#17C3D5] rounded-xl font-bold cursor-pointer transition-colors">
                    <ChartIcon />
                    <span>Analytics</span>
                </div>
            </nav>
        </div>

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
            <h1 className="text-2xl font-serif font-bold text-gray-800">Business Intelligence</h1>
            <div className="flex items-center gap-4">
                <div className="relative hidden md:block">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400"><SearchIcon /></div>
                    <input type="text" placeholder="Search reports..." className="pl-10 pr-4 py-2 rounded-full border border-gray-200 text-sm focus:outline-none focus:border-[#17C3D5] w-64 bg-gray-50 focus:bg-white transition-all"/>
                </div>
                <button className="flex items-center gap-2 bg-gray-900 text-white px-5 py-2 rounded-full font-bold text-sm shadow-md hover:bg-gray-800 transition-colors">
                    <DownloadIcon />
                    <span>Download Report</span>
                </button>
            </div>
        </header>

        <div className="p-8">
            
            {/* --- KPI CARDS (UPDATED WITH ICONS) --- */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {ANALYTICS_STATS.map((stat, idx) => (
                    <div key={idx} className="relative overflow-hidden bg-white p-6 rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-500 group border border-gray-100 hover:-translate-y-1">
                        <div className={`absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br ${stat.color} opacity-20 blur-xl group-hover:scale-150 transition-transform duration-700`}></div>
                        <div className="relative z-10 flex justify-between items-start mb-6">
                            <div className={`w-12 h-12 rounded-2xl ${stat.bg} flex items-center justify-center text-[#17C3D5] shadow-inner border border-white`}>
                                {stat.icon}
                            </div>
                            <span className={`text-[10px] font-bold px-2 py-1 rounded-full border ${stat.isPositive ? 'bg-green-50 text-green-600 border-green-100' : 'bg-red-50 text-red-600 border-red-100'}`}>{stat.change}</span>
                        </div>
                        <div className="relative z-10">
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
                            <h3 className="text-4xl font-serif font-black text-gray-800 tracking-tight">{stat.value}</h3>
                        </div>
                        <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${stat.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                    </div>
                ))}
            </div>

            {/* --- CHARTS SECTION --- */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                
                {/* 1. REVENUE TRENDS (AREA CHART) */}
                <div className="lg:col-span-2 bg-white rounded-[2rem] border border-gray-100 shadow-sm p-8 flex flex-col min-h-[450px]">
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <h3 className="text-xl font-bold text-gray-800">Revenue Trends</h3>
                            <p className="text-sm text-gray-400 font-medium mt-1">Comparison: {period} vs Last Year</p>
                        </div>
                        <select 
                            value={period}
                            onChange={(e) => setPeriod(e.target.value)}
                            className="bg-gray-50 border border-gray-200 text-gray-600 text-sm font-bold rounded-xl px-4 py-2 outline-none focus:border-[#17C3D5] transition-all cursor-pointer"
                        >
                            <option value="This Year">This Year</option>
                            <option value="Last 6 Months">Last 6 Months</option>
                            <option value="Last Quarter">Last Quarter</option>
                        </select>
                    </div>

                    <div className="flex-1 w-full h-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={REVENUE_DATA} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                          <defs>
                            <linearGradient id="colorThisYear" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#17C3D5" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="#17C3D5" stopOpacity={0}/>
                            </linearGradient>
                            <linearGradient id="colorLastYear" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.2}/>
                              <stop offset="95%" stopColor="#94a3b8" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 600}} dy={10} />
                          <YAxis 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 600}} 
                            tickFormatter={formatCurrency} 
                            dx={-10} 
                          />
                          <Tooltip content={<RevenueTooltip />} cursor={{ stroke: '#17C3D5', strokeWidth: 1, strokeDasharray: '3 3' }} />
                          <Area type="monotone" dataKey="lastYear" stroke="#94a3b8" fillOpacity={1} fill="url(#colorLastYear)" strokeWidth={2} activeDot={{ r: 4 }} name="Last Year" />
                          <Area type="monotone" dataKey="thisYear" stroke="#17C3D5" fillOpacity={1} fill="url(#colorThisYear)" strokeWidth={3} activeDot={{ r: 6, strokeWidth: 0, fill: '#17C3D5' }} name="This Year" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                    
                    <div className="flex items-center justify-center gap-6 mt-4">
                      <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#17C3D5]"></span><span className="text-sm font-bold text-gray-600">This Year</span></div>
                      <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-gray-400"></span><span className="text-sm font-bold text-gray-400">Last Year</span></div>
                    </div>
                </div>

                {/* 2. MEMBERSHIP (PIE CHART) */}
                <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm p-8 flex flex-col items-center justify-center relative overflow-hidden">
                    <h3 className="text-lg font-bold text-gray-800 mb-8 self-start w-full border-b border-gray-50 pb-4">Membership Split</h3>
                    <div className="relative w-full h-64 flex justify-center items-center">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={MEMBERSHIP_DATA}
                              innerRadius={60}
                              outerRadius={80}
                              paddingAngle={5}
                              dataKey="value"
                              cornerRadius={10}
                              startAngle={90}
                              endAngle={450}
                              animationDuration={1500}
                              animationEasing="ease-out"
                            >
                              {MEMBERSHIP_DATA.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={PIE_COLORS[index]} stroke="none" />
                              ))}
                            </Pie>
                            <Tooltip content={<PieTooltip />} />
                          </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <span className="text-4xl font-serif font-black text-gray-800">2.8k</span>
                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Total Users</span>
                        </div>
                    </div>
                    <div className="w-full mt-4 space-y-3">
                        {MEMBERSHIP_DATA.map((item, idx) => (
                          <div key={idx} className="flex items-center justify-between text-xs">
                              <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: PIE_COLORS[idx] }}></span>
                                <span className="font-bold text-gray-600">{item.name}</span>
                              </div>
                              <span className="font-mono text-gray-400">{item.value}%</span>
                          </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* 3. FLIGHT POPULARITY (REDESIGNED) */}
            <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm p-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8">
                    <div>
                        <h3 className="text-xl font-bold text-gray-800">Flight Popularity</h3>
                        <p className="text-xs text-gray-400 mt-1">Bookings distribution by time slot</p>
                    </div>
                    <div className="flex gap-4 mt-4 md:mt-0">
                        <div className="text-right">
                           <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Most Popular</span>
                           <span className="text-sm font-bold text-[#fbbf24]">Sunrise (450)</span>
                        </div>
                        <button className="text-xs font-bold text-[#17C3D5] uppercase tracking-wider hover:underline self-end">Full Report</button>
                    </div>
                </div>

                <div className="w-full h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={FLIGHT_PERFORMANCE} barSize={50}>
                            {/* Gradients definitions */}
                            <defs>
                                <linearGradient id="amberGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#fbbf24" stopOpacity={0.8}/>
                                    <stop offset="100%" stopColor="#fbbf24" stopOpacity={0.3}/>
                                </linearGradient>
                                <linearGradient id="skyGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.8}/>
                                    <stop offset="100%" stopColor="#38bdf8" stopOpacity={0.3}/>
                                </linearGradient>
                                <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#60a5fa" stopOpacity={0.8}/>
                                    <stop offset="100%" stopColor="#60a5fa" stopOpacity={0.3}/>
                                </linearGradient>
                                <linearGradient id="orangeGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#fb923c" stopOpacity={0.8}/>
                                    <stop offset="100%" stopColor="#fb923c" stopOpacity={0.3}/>
                                </linearGradient>
                            </defs>

                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                            <XAxis 
                                dataKey="label" 
                                axisLine={false} 
                                tickLine={false} 
                                tick={{fill: '#9ca3af', fontSize: 12, fontWeight: 700}} 
                                dy={10}
                            />
                            <Tooltip content={<CustomBarTooltip />} cursor={{fill: '#f9fafb'}} />
                            
                            <Bar dataKey="bookings" radius={[12, 12, 4, 4]}>
                                {FLIGHT_PERFORMANCE.map((entry, index) => {
                                    const gradients = ["url(#amberGradient)", "url(#skyGradient)", "url(#blueGradient)", "url(#orangeGradient)"];
                                    return <Cell key={`cell-${index}`} fill={gradients[index % gradients.length]} strokeWidth={0} />;
                                })}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

        </div>
      </main>
    </div>
  );
}