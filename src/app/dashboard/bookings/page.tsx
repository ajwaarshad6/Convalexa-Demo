"use client";

import React, { useState } from "react";
import Link from "next/link"; // Required for navigation

// --- MOCK DATA ---
const ALL_BOOKINGS = [
  { id: "BWR-9012", name: "Ali Khan", email: "ali.k@example.com", date: "Dec 12, 2025", slot: "10:00 AM", type: "Non-Member", status: "Confirmed", payment: "Credit Card", amount: "15,000" },
  { id: "BWR-9011", name: "Sara Ahmed", email: "sara.ahmed@gmail.com", date: "Dec 12, 2025", slot: "10:15 AM", type: "Member", status: "Pending", payment: "Cash", amount: "5,000" },
  { id: "BWR-9010", name: "John Doe", email: "j.doe@corp.com", date: "Dec 11, 2025", slot: "04:30 PM", type: "Non-Member", status: "Cancelled", payment: "Bank Transfer", amount: "15,000" },
  { id: "BWR-9009", name: "Fatima Noor", email: "fatima.n@design.co", date: "Dec 11, 2025", slot: "05:00 PM", type: "Referral", status: "Confirmed", payment: "Credit Card", amount: "7,000" },
  { id: "BWR-9008", name: "Usman Zafar", email: "usman.z@tech.pk", date: "Dec 10, 2025", slot: "06:00 AM", type: "Member", status: "Confirmed", payment: "Wallet", amount: "5,000" },
  { id: "BWR-9007", name: "Ayesha Malik", email: "ayesha.m@edu.pk", date: "Dec 10, 2025", slot: "06:15 AM", type: "Non-Member", status: "Pending", payment: "Credit Card", amount: "15,000" },
  { id: "BWR-9006", name: "Robert Smith", email: "bob.smith@usa.net", date: "Dec 09, 2025", slot: "05:30 PM", type: "Non-Member", status: "Confirmed", payment: "Credit Card", amount: "15,000" },
  { id: "BWR-9005", name: "Zainab Bibi", email: "zainab.b@home.pk", date: "Dec 09, 2025", slot: "11:00 AM", type: "Referral", status: "Cancelled", payment: "Cash", amount: "7,000" },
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
const PlusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>;
const DotsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM12.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM18.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" /></svg>;

export default function BookingsPage() {
  const [activeTab, setActiveTab] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredBookings = ALL_BOOKINGS.filter((booking) => {
    const matchesTab = activeTab === "All" || booking.status === activeTab;
    const matchesSearch = 
      booking.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      booking.id.toLowerCase().includes(searchTerm.toLowerCase());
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
                {/* NAVIGATION FIXES HERE */}
                <Link href="/dashboard">
                    <div className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-gray-50 hover:text-gray-900 rounded-xl font-medium cursor-pointer transition-colors">
                        <HomeIcon />
                        <span>Dashboard</span>
                    </div>
                </Link>
                {/* Current Page: Bookings */}
                <div className="flex items-center gap-3 px-4 py-3 bg-[#17C3D5]/10 text-[#17C3D5] rounded-xl font-bold cursor-pointer transition-colors">
                    <CalendarIcon />
                    <span>Bookings</span>
                </div>
                <Link href="/dashboard/passengers">
                    <div className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-gray-50 hover:text-gray-900 rounded-xl font-medium cursor-pointer transition-colors">
                        <UserIcon />
                        <span>Passengers</span>
                    </div>
                </Link>
                <Link href="/dashboard/analytics">
                    <div className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-gray-50 hover:text-gray-900 rounded-xl font-medium cursor-pointer transition-colors">
                        <ChartIcon />
                        <span>Analytics</span>
                    </div>
                </Link>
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
            <h1 className="text-2xl font-serif font-bold text-gray-800">Booking Management</h1>
            <div className="flex items-center gap-4">
                <button className="flex items-center gap-2 bg-[#17C3D5] text-white px-4 py-2 rounded-full font-bold text-sm shadow-md shadow-cyan-200 hover:bg-cyan-600 transition-colors">
                    <PlusIcon />
                    <span>New Booking</span>
                </button>
            </div>
        </header>

        <div className="p-8">
            <div className="bg-white rounded-2xl p-4 mb-8 shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex p-1 bg-gray-100 rounded-xl w-full md:w-auto">
                    {['All', 'Confirmed', 'Pending', 'Cancelled'].map((tab) => (
                        <button key={tab} onClick={() => setActiveTab(tab)} className={`px-6 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-300 ${activeTab === tab ? 'bg-white text-[#17C3D5] shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}>{tab}</button>
                    ))}
                </div>
                <div className="flex items-center gap-3 w-full md:w-auto">
                    <div className="relative w-full md:w-64">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400"><SearchIcon /></div>
                        <input type="text" placeholder="Search passenger..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#17C3D5] w-full bg-gray-50 focus:bg-white transition-all" />
                    </div>
                    <button className="p-2.5 rounded-xl border border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-[#17C3D5] transition-colors"><FilterIcon /></button>
                </div>
            </div>

            <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50/50 border-b border-gray-100">
                            <tr className="text-left text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                                <th className="py-5 pl-8">Passenger</th>
                                <th className="py-5">Date & Slot</th>
                                <th className="py-5">Type</th>
                                <th className="py-5">Payment</th>
                                <th className="py-5">Status</th>
                                <th className="py-5 text-right pr-8">Amount</th>
                                <th className="py-5 text-center w-16">Action</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            {filteredBookings.length > 0 ? (
                                filteredBookings.map((booking, idx) => (
                                    <tr key={booking.id} className="group hover:bg-gray-50/80 transition-colors border-b border-gray-50 last:border-0">
                                        <td className="py-5 pl-8">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-[#17C3D5]/10 flex items-center justify-center text-sm font-bold text-[#17C3D5] border border-[#17C3D5]/20 shadow-sm">{getInitials(booking.name)}</div>
                                                <div><div className="font-bold text-gray-800">{booking.name}</div><div className="text-xs text-gray-400 font-mono">{booking.id}</div></div>
                                            </div>
                                        </td>
                                        <td className="py-5"><div className="font-medium text-gray-700">{booking.date}</div><div className="text-xs text-gray-400">{booking.slot}</div></td>
                                        <td className="py-5"><span className={`text-[10px] uppercase font-bold px-2 py-1 rounded-md border ${booking.type === 'Member' ? 'bg-purple-50 text-purple-600 border-purple-100' : booking.type === 'Referral' ? 'bg-blue-50 text-blue-600 border-blue-100' : 'bg-gray-50 text-gray-600 border-gray-200'}`}>{booking.type}</span></td>
                                        <td className="py-5"><div className="text-xs font-bold text-gray-500 flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-gray-300"></span>{booking.payment}</div></td>
                                        <td className="py-5">
                                            <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] uppercase font-bold tracking-wide ${
                                                booking.status === 'Confirmed' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 
                                                booking.status === 'Pending' ? 'bg-yellow-50 text-yellow-600 border border-yellow-100' : 
                                                'bg-red-50 text-red-600 border border-red-100'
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
                                        <td className="py-5 text-right pr-8 font-mono font-bold text-gray-800">PKR {booking.amount}</td>
                                        <td className="py-5 text-center"><button className="text-gray-400 hover:text-[#17C3D5] p-2 rounded-full hover:bg-[#17C3D5]/5 transition-colors"><DotsIcon /></button></td>
                                    </tr>
                                ))
                            ) : (
                                <tr><td colSpan={7} className="py-12 text-center text-gray-400">No bookings found matching your criteria.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
                <div className="p-6 border-t border-gray-100 flex justify-between items-center bg-gray-50/30">
                    <span className="text-xs text-gray-400 font-medium">Showing {filteredBookings.length} of {ALL_BOOKINGS.length} bookings</span>
                    <div className="flex gap-2"><button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-xs font-bold text-gray-500 disabled:opacity-50 hover:bg-gray-50" disabled>Previous</button><button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-xs font-bold text-gray-500 hover:bg-gray-50">Next</button></div>
                </div>
            </div>
        </div>
      </main>
    </div>
  );
}