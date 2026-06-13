"use client";

import React, { useState } from "react";
import Link from "next/link";

// --- MOCK DATA ---
const ALL_PASSENGERS = [
  { id: "P-1001", name: "Ali Khan", email: "ali.k@example.com", phone: "+92 300 1234567", type: "Member", totalFlights: 12, totalSpent: "180,000", status: "Active", lastFlight: "Dec 12, 2025" },
  { id: "P-1002", name: "Sara Ahmed", email: "sara.a@gmail.com", phone: "+92 321 9876543", type: "Referral", totalFlights: 24, totalSpent: "450,000", status: "Active", lastFlight: "Dec 10, 2025" },
  { id: "P-1003", name: "John Doe", email: "john.d@corp.com", phone: "+1 555 0192834", type: "Non-Member", totalFlights: 1, totalSpent: "15,000", status: "Inactive", lastFlight: "Nov 20, 2025" },
  { id: "P-1004", name: "Fatima Noor", email: "fatima.n@design.co", phone: "+92 333 5556667", type: "Referral", totalFlights: 3, totalSpent: "21,000", status: "Active", lastFlight: "Dec 11, 2025" },
  { id: "P-1005", name: "Usman Zafar", email: "usman.z@tech.pk", phone: "+92 345 1122334", type: "Member", totalFlights: 8, totalSpent: "95,000", status: "Active", lastFlight: "Dec 05, 2025" },
  { id: "P-1006", name: "Ayesha Malik", email: "ayesha.m@edu.pk", phone: "+92 301 4433221", type: "Non-Member", totalFlights: 2, totalSpent: "30,000", status: "Active", lastFlight: "Dec 08, 2025" },
  { id: "P-1007", name: "Robert Smith", email: "rob.smith@usa.net", phone: "+44 7700 900077", type: "Referral", totalFlights: 15, totalSpent: "280,000", status: "Away", lastFlight: "Oct 15, 2025" },
  { id: "P-1008", name: "Zainab Bibi", email: "zainab.b@home.pk", phone: "+92 312 0099887", type: "Referral", totalFlights: 1, totalSpent: "7,000", status: "Inactive", lastFlight: "Sep 30, 2025" },
];

const getInitials = (name: string) => {
  return name.split(' ').map(word => word[0]).join('').toUpperCase().slice(0, 2);
};

// --- ICONS ---
const HomeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" /></svg>;
const CalendarIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" /></svg>;
const UserIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" /></svg>;
const ChartIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" /></svg>;
const SearchIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>;
const FilterIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z" /></svg>;
const MailIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>;
const PhoneIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>;

// --- NEW KPI ICONS ---
const UserGroupIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" /></svg>;
const IdentificationIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5zm6-10.125a1.875 1.875 0 11-3.75 0 1.875 1.875 0 013.75 0zm1.294 6.336a6.721 6.721 0 01-3.17.789 6.721 6.721 0 01-3.168-.789 3.376 3.376 0 016.338 0z" /></svg>;
const UserPlusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M19 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zM4 19.235v-.11a6.375 6.375 0 0112.75 0v.109A12.318 12.318 0 0110.374 21c-2.331 0-4.512-.645-6.374-1.766z" /></svg>;

const PASSENGER_STATS = [
    { label: "Total Passengers", value: "2,845", change: "+145 this month", icon: <UserGroupIcon />, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Active Members", value: "856", change: "+12% growth", icon: <IdentificationIcon />, color: "text-purple-600", bg: "bg-purple-50" },
    { label: "New Signups", value: "48", change: "Last 7 days", icon: <UserPlusIcon />, color: "text-emerald-600", bg: "bg-emerald-50" },
];

export default function PassengersPage() {
  const [activeTab, setActiveTab] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPassengers = ALL_PASSENGERS.filter((passenger) => {
    // UPDATED FILTER LOGIC: Changed "VIP" to "Referral"
    const matchesTab = activeTab === "All" || 
                        (activeTab === "Referral" && passenger.type === "Referral") ||
                        (activeTab === "Members" && passenger.type === "Member") ||
                        (activeTab === "Non-Members" && passenger.type === "Non-Member");
    
    const matchesSearch = 
      passenger.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      passenger.email.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="flex h-screen bg-[#F5F8FA] font-sans text-gray-700">
      <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col justify-between">
        <div>
            <div className="h-20 flex items-center px-8 border-b border-gray-100">
                <span className="text-xl font-serif font-black tracking-tighter text-gray-900">
                    BLUE <span className="text-[#17C3D5]">WORLD RESORT</span>
                </span>
            </div>
            <nav className="p-4 space-y-2 mt-4">
                <Link href="/dashboard"><div className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-gray-50 hover:text-gray-900 rounded-xl font-medium cursor-pointer transition-colors"><HomeIcon /><span>Dashboard</span></div></Link>
                <Link href="/dashboard/bookings"><div className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-gray-50 hover:text-gray-900 rounded-xl font-medium cursor-pointer transition-colors"><CalendarIcon /><span>Bookings</span></div></Link>
                <div className="flex items-center gap-3 px-4 py-3 bg-[#17C3D5]/10 text-[#17C3D5] rounded-xl font-bold cursor-pointer transition-colors"><UserIcon /><span>Passengers</span></div>
                <Link href="/dashboard/analytics"><div className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-gray-50 hover:text-gray-900 rounded-xl font-medium cursor-pointer transition-colors"><ChartIcon /><span>Analytics</span></div></Link>
            </nav>
        </div>
        <div className="p-4 border-t border-gray-100">
            <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden flex items-center justify-center text-xl">👨‍✈️</div>
                <div><p className="text-sm font-bold text-gray-900">Admin User</p><p className="text-xs text-gray-400">Manager</p></div>
            </div>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto">
        <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-8 sticky top-0 z-30">
            <h1 className="text-2xl font-serif font-bold text-gray-800">Passenger Directory</h1>
            <div className="flex items-center gap-4">
                <button className="bg-gray-900 text-white px-5 py-2 rounded-full font-bold text-sm shadow-md hover:bg-gray-800 transition-colors">Export Data</button>
            </div>
        </header>

        <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {PASSENGER_STATS.map((stat, idx) => (
                    <div key={idx} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
                        <div className={`w-12 h-12 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center`}>
                            {stat.icon}
                        </div>
                        <div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">{stat.label}</p>
                            <div className="flex items-baseline gap-2">
                                <h3 className="text-2xl font-bold text-gray-800">{stat.value}</h3>
                                <span className={`text-[10px] font-bold ${stat.color} bg-gray-50 px-1.5 py-0.5 rounded`}>{stat.change}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-white rounded-2xl p-4 mb-8 shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex p-1 bg-gray-100 rounded-xl w-full md:w-auto overflow-x-auto">
                    {/* UPDATED TABS: Replaced 'VIP' with 'Referral' */}
                    {['All', 'Members', 'Non-Members', 'Referral'].map((tab) => (
                        <button key={tab} onClick={() => setActiveTab(tab)} className={`px-6 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap ${activeTab === tab ? 'bg-white text-[#17C3D5] shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}>{tab}</button>
                    ))}
                </div>
                <div className="flex items-center gap-3 w-full md:w-auto">
                    <div className="relative w-full md:w-64">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400"><SearchIcon /></div>
                        <input type="text" placeholder="Search name or email..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#17C3D5] w-full bg-gray-50 focus:bg-white transition-all" />
                    </div>
                    <button className="p-2.5 rounded-xl border border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-[#17C3D5] transition-colors"><FilterIcon /></button>
                </div>
            </div>

            <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50/50 border-b border-gray-100">
                            <tr className="text-left text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                                <th className="py-5 pl-8">Passenger Profile</th>
                                <th className="py-5">Membership</th>
                                <th className="py-5">Stats</th>
                                <th className="py-5">Last Activity</th>
                                <th className="py-5">Status</th>
                                <th className="py-5 text-right pr-8">Contact</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            {filteredPassengers.length > 0 ? (
                                filteredPassengers.map((passenger, idx) => (
                                    <tr key={passenger.id} className="group hover:bg-gray-50/80 transition-colors border-b border-gray-50 last:border-0">
                                        <td className="py-5 pl-8">
                                            <div className="flex items-center gap-4">
                                                <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-gray-100 to-gray-200 flex items-center justify-center text-sm font-black text-gray-500 border border-white shadow-sm ring-2 ring-gray-50 group-hover:ring-[#17C3D5]/20 transition-all">{getInitials(passenger.name)}</div>
                                                <div><div className="font-bold text-gray-800 text-base">{passenger.name}</div><div className="text-xs text-gray-400 font-mono">{passenger.id}</div></div>
                                            </div>
                                        </td>
                                        <td className="py-5">
                                            {/* UPDATED STYLE LOGIC: Checks for 'Referral' instead of 'VIP' */}
                                            <span className={`text-[10px] uppercase font-bold px-2.5 py-1 rounded-md border ${passenger.type === 'Referral' ? 'bg-purple-50 text-purple-600 border-purple-100 shadow-sm' : passenger.type === 'Member' ? 'bg-blue-50 text-blue-600 border-blue-100' : 'bg-gray-50 text-gray-500 border-gray-200'}`}>
                                                {passenger.type}
                                            </span>
                                        </td>
                                        <td className="py-5"><div className="flex flex-col gap-1"><div className="text-xs font-bold text-gray-700">{passenger.totalFlights} Flights</div><div className="text-[10px] font-medium text-gray-400">Total Spent: <span className="font-mono text-gray-600">{passenger.totalSpent}</span></div></div></td>
                                        <td className="py-5"><div className="text-xs font-medium text-gray-600 bg-gray-100/50 px-2 py-1 rounded-lg w-fit">{passenger.lastFlight}</div></td>
                                        <td className="py-5">
                                            <div className="flex items-center gap-2">
                                                {/* --- ANIMATED STATUS DOT --- */}
                                                <span className={`w-2 h-2 rounded-full animate-pulse ${
                                                    passenger.status === 'Active' ? 'bg-emerald-500 shadow-[0_0_8px_#34d399]' : 
                                                    passenger.status === 'Away' ? 'bg-amber-500 shadow-[0_0_8px_#fbbf24]' : 
                                                    'bg-red-500 shadow-[0_0_8px_#f87171]'
                                                }`}></span>
                                                <span className={`text-xs font-bold ${
                                                    passenger.status === 'Active' ? 'text-emerald-700' : 
                                                    passenger.status === 'Away' ? 'text-amber-700' : 
                                                    'text-red-700'
                                                }`}>
                                                    {passenger.status}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="py-5 text-right pr-8">
                                            <div className="flex items-center justify-end gap-2">
                                                <a href={`mailto:${passenger.email}`} className="p-2 rounded-full border border-gray-200 text-gray-400 hover:text-[#17C3D5] hover:border-[#17C3D5] hover:bg-[#17C3D5]/5 transition-all" title={passenger.email}><MailIcon /></a>
                                                <a href={`tel:${passenger.phone}`} className="p-2 rounded-full border border-gray-200 text-gray-400 hover:text-[#17C3D5] hover:border-[#17C3D5] hover:bg-[#17C3D5]/5 transition-all" title={passenger.phone}><PhoneIcon /></a>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr><td colSpan={6} className="py-12 text-center text-gray-400">No passengers found matching your criteria.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
                <div className="p-6 border-t border-gray-100 flex justify-between items-center bg-gray-50/30">
                    <span className="text-xs text-gray-400 font-medium">Showing {filteredPassengers.length} of {ALL_PASSENGERS.length} passengers</span>
                    <div className="flex gap-2"><button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-xs font-bold text-gray-500 disabled:opacity-50 hover:bg-gray-50" disabled>Previous</button><button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-xs font-bold text-gray-500 hover:bg-gray-50">Next</button></div>
                </div>
            </div>
        </div>
      </main>
    </div>
  );
}