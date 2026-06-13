"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link"; 

// --- TYPES ---
type WeatherStatus = "Optimal" | "Moderate" | "Unfavorable";
type MembershipType = "Member" | "Non-Member" | "Referral";

interface FlightSlot {
  id: string;
  timeRange: string;
  windSpeed: number;
  temp: number;
  status: WeatherStatus;
}

// --- CONFIG ---
const HERO_SLIDES = [
  {
    image: "/h1.jpg",
    title: "SOAR ABOVE IT ALL",
    subtitle: "Witness the majesty of Blue World City from the ultimate vantage point"
  },
  {
    image: "/h2.jpg",
    title: "A SILENT ADVENTURE",
    subtitle: "Drift peacefully over lakes and landmarks in our premium fleet"
  },
  {
    image: "/f1.jpg",
    title: "MAKE MEMORIES FLY",
    subtitle: "The perfect escape for families couples and thrill seekers alike"
  }
];

const GALLERY_ITEMS = [
    { id: 1, title: "Morning Ascent", angle: "Low Angle", img: "/a1.jpg" },
    { id: 2, title: "Valley Drift", angle: "Wide Shot", img: "/valley2.jpg" },
    { id: 3, title: "Cappadocia Vibes", angle: "Horizon", img: "/Cappadocia Vibes.webp" },
    { id: 4, title: "Over The Hills", angle: "Bird's Eye", img: "/Over The Hills.jpeg" },
    { id: 5, title: "Sunset Silhouette", angle: "Contrast", img: "/Sunset Silhouette.webp" },
    { id: 6, title: "Festival Colors", angle: "Close Up", img: "/Festival Colors.jpg" },
    { id: 7, title: "Alpine Flight", angle: "Panoramic", img: "/Alpine Flight.jpg" },
    { id: 8, title: "Golden Hour", angle: "Sun Flare", img: "/Golden Hour.webp" },
];

const PRICING = {
  "Non-Member": 15000,
  "Member": 5000,
  "Referral": 7000
};

// --- HELPERS ---
const generateNextTenDays = () => {
  const dates = [];
  const today = new Date();
  for (let i = 0; i < 10; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    const formatted = new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' }).format(date);
    dates.push({ value: date.toISOString().split('T')[0], label: formatted });
  }
  return dates;
};

const generateSmartSchedule = (): FlightSlot[] => {
  const slots: FlightSlot[] = [];
  let hour = 10; let minute = 0; const endHour = 18;
  let counter = 0;
  
  while (hour < endHour) {
    const isPM = hour >= 12;
    const displayHour = hour > 12 ? hour - 12 : hour;
    const startStr = `${displayHour}:${minute.toString().padStart(2, '0')} ${isPM ? 'PM' : 'AM'}`;
    let endMin = minute + 10; let endH = hour;
    if (endMin >= 60) { endMin -= 60; endH += 1; }
    const endDisplayH = endH > 12 ? endH - 12 : endH;
    const endStr = `${endDisplayH}:${endMin.toString().padStart(2, '0')} ${endH >= 12 ? 'PM' : 'AM'}`;
    
    let baseWind = 3; 
    if (hour >= 13 && hour <= 16) baseWind += (counter % 5) + 2; 
    else baseWind += (counter % 3);
    
    const windSpeed = baseWind;
    let status: WeatherStatus = "Optimal";
    if (windSpeed > 5 && windSpeed <= 8) status = "Moderate";
    if (windSpeed > 8) status = "Unfavorable";
    
    slots.push({ id: `${hour}-${minute}`, timeRange: `${startStr} - ${endStr}`, windSpeed, temp: 24 + (hour - 10), status });
    minute += 15; if (minute >= 60) { minute -= 60; hour += 1; }
    counter++;
  }
  return slots;
};

const flightSchedule = generateSmartSchedule();

export default function HotAirBalloonsPage() {
  const [selectedSlot, setSelectedSlot] = useState<FlightSlot | null>(null);
  const [membershipType, setMembershipType] = useState<MembershipType>("Non-Member");
  const [paymentMethod, setPaymentMethod] = useState("Credit Card");
  const [availableDates, setAvailableDates] = useState<{value: string, label: string}[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [currentTime, setCurrentTime] = useState<string>("");
  const [mounted, setMounted] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [invoiceId, setInvoiceId] = useState("0000");

  // --- NEW: LIGHTBOX STATE ---
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // --- ANIMATION STATE & REFS ---
  const [isTitleInView, setIsTitleInView] = useState(false);
  const titleSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    const dates = generateNextTenDays();
    setAvailableDates(dates);
    if(dates.length > 0) setSelectedDate(dates[0].value);
    
    setInvoiceId(Math.floor(1000 + Math.random() * 9000).toString());

    const updateTime = () => {
      const now = new Date();
      const timeString = now.toLocaleTimeString('en-US', { timeZone: 'Asia/Karachi', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
      setCurrentTime(timeString);
    };
    updateTime();
    const clockTimer = setInterval(updateTime, 1000);

    const slideTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsTitleInView(true);
          observer.disconnect(); 
        }
      },
      { threshold: 0.3 } 
    );

    if (titleSectionRef.current) {
      observer.observe(titleSectionRef.current);
    }

    return () => {
      clearInterval(clockTimer);
      clearInterval(slideTimer);
      observer.disconnect();
    };
  }, []);

  const getStatusConfig = (status: WeatherStatus) => {
    switch (status) {
      case "Optimal": return { color: "bg-emerald-400", text: "text-emerald-500", label: "Perfect Conditions", icon: "✓" };
      case "Moderate": return { color: "bg-yellow-400", text: "text-yellow-600", label: "Flight Permitted", icon: "⚠" };
      case "Unfavorable": return { color: "bg-rose-500", text: "text-rose-500", label: "High Winds - Grounded", icon: "✕" };
    }
  };

  const currentConfig = selectedSlot ? getStatusConfig(selectedSlot.status) : getStatusConfig("Optimal");
  const displayWind = selectedSlot ? selectedSlot.windSpeed : 4; 
  const displayTemp = selectedSlot ? selectedSlot.temp : 24;
  const currentPrice = PRICING[membershipType];

  return (
    <main className="min-h-screen bg-white font-sans text-gray-700 selection:bg-[#17C3D5] selection:text-white">
      
      

      {/* --- HERO SLIDESHOW SECTION --- */}
      <section className="relative w-full h-[60vh] md:h-[80vh] bg-gray-900 overflow-hidden group">
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
            style={{ backgroundImage: `url('${slide.image}')` }}
          >
             <div className="absolute inset-0 flex flex-col items-center justify-center text-center bg-black/40 px-4">
                <div className={`transition-all duration-1000 transform ${index === currentSlide ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}>
                   <span className="inline-block py-1 px-3 rounded-full bg-[#17C3D5]/20 border border-[#17C3D5]/40 backdrop-blur-md text-[#17C3D5] text-xs font-bold tracking-[0.2em] uppercase mb-4">
                     Blue World Aviation
                   </span>
                   <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-4 tracking-tight drop-shadow-lg max-w-4xl mx-auto leading-tight">
                     {slide.title}
                   </h1>
                   <p className="text-gray-200 text-lg md:text-xl font-light max-w-2xl mx-auto tracking-wide drop-shadow-md">
                     {slide.subtitle}
                   </p>
                </div>
             </div>
          </div>
        ))}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-3 z-20">
          {HERO_SLIDES.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? "bg-[#17C3D5] w-8 shadow-[0_0_10px_#17C3D5]" 
                  : "bg-white/50 hover:bg-white/80"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* --- TITLE SECTION --- */}
      <section ref={titleSectionRef} className="relative py-24 md:py-32 px-6 overflow-hidden bg-[#fafafa]">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-[#17C3D5]/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-[pulse_10s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-purple-200/40 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-[pulse_8s_ease-in-out_infinite_reverse]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border-[1px] border-gray-100 rounded-full opacity-40 pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border-[1px] border-gray-100 rounded-full opacity-60 pointer-events-none"></div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 xl:gap-40 items-center">
              <div className="relative">
                <span className={`block text-[#17C3D5] font-bold tracking-[0.3em] text-sm mb-4 uppercase pl-1 transition-all duration-700 ${isTitleInView ? 'animate-slide-up' : 'opacity-0'}`}>
                   Blue World Resort
                </span>
                <h1 className={`text-6xl md:text-8xl lg:text-8xl xl:text-9xl font-serif font-black leading-[0.9] text-gray-900 tracking-tight transition-all duration-1000 ${isTitleInView ? 'animate-slide-up delay-200' : 'opacity-0'}`}>
                   HOT<br/>
                   AIR<br/>
                   <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#17C3D5] to-purple-400">
                     BALLOONS
                   </span>
                </h1>
                <div className={`w-24 h-2 bg-gray-900 mt-8 mb-6 transition-all duration-700 ${isTitleInView ? 'animate-slide-up delay-500' : 'opacity-0'}`}></div>
              </div>

              <div className="relative">
                <div className={`bg-white/70 backdrop-blur-xl border-[1.5px] border-white/60 p-8 md:p-12 rounded-[2rem] shadow-[0_25px_50px_-12px_rgba(23,195,213,0.25),0_10px_20px_-10px_rgba(0,0,0,0.1)] relative z-10 duration-500 ml-16 animate-float ${isTitleInView ? 'animate-in fade-in slide-in-from-right-8 duration-1000' : 'opacity-0'}`}>
                   <div className="absolute -left-12 -top-14 text-[12rem] text-[#17C3D5]/10 font-serif font-black z-[-1] select-none pointer-events-none leading-none">”</div>
                   <p className="text-gray-600 text-lg md:text-xl leading-relaxed mb-6 font-light relative z-10">
                      <span className="text-4xl text-[#17C3D5] font-serif float-left mr-0 mt-[-10px]">T</span>
                      ake to the skies and marvel at the panoramic views of Blue World City. Witness iconic attractions like the Worlds Tallest Horse Mascots, BW Tower, and Asias Largest Dancing Fountains from a breathtaking aerial perspective.
                   </p>
                   <p className="text-gray-500 font-medium text-sm tracking-wide uppercase flex items-center gap-3 relative z-10">
                      <span className="w-8 h-[1px] bg-[#17C3D5]"></span>
                      An Experience Beyond Clouds
                   </p>
                </div>
              </div>
          </div>
        </div>
      </section>

      {/* --- GALLERY SECTION --- */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-[95%] mx-auto">
            <div className="text-center mb-16">
               <span className="text-[#17C3D5] font-bold tracking-widest text-xs uppercase mb-2 block">The Gallery</span>
               <h3 className="text-3xl md:text-5xl font-serif font-bold text-gray-800">
                  <span className="italic font-light text-gray-400 mr-2">#</span>BlueWorldFromAbove
               </h3>
               <p className="text-sm text-gray-400 mt-4">Click an image to expand</p>
            </div>
            
            <div className="flex flex-col gap-6">
                {/* Row 1 */}
                <div className="flex flex-col md:flex-row h-[400px] w-full gap-4">
                    {GALLERY_ITEMS.slice(0, 4).map((item) => (
                        <div 
                          key={item.id} 
                          onClick={() => setSelectedImage(item.img)} 
                          className="group relative flex-1 hover:flex-[2.5] transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] rounded-[2rem] overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl grayscale-[10%] hover:grayscale-0"
                        >
                            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out group-hover:scale-110" style={{ backgroundImage: `url('${item.img}')` }}></div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
                            <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 opacity-90 group-hover:opacity-100">
                                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500 opacity-0 group-hover:opacity-100 flex flex-col gap-1">
                                    <div className="w-8 h-0.5 bg-[#17C3D5] mb-2"></div>
                                    <h4 className="text-2xl font-serif font-bold text-white leading-tight">{item.title}</h4>
                                    <p className="text-gray-300 text-[10px] uppercase tracking-wider">{item.angle} View</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                {/* Row 2 */}
                <div className="flex flex-col md:flex-row h-[400px] w-full gap-4">
                    {GALLERY_ITEMS.slice(4, 8).map((item) => (
                        <div 
                          key={item.id} 
                          onClick={() => setSelectedImage(item.img)} 
                          className="group relative flex-1 hover:flex-[2.5] transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] rounded-[2rem] overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl grayscale-[10%] hover:grayscale-0"
                        >
                            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out group-hover:scale-110" style={{ backgroundImage: `url('${item.img}')` }}></div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
                            <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 opacity-90 group-hover:opacity-100">
                                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500 opacity-0 group-hover:opacity-100 flex flex-col gap-1">
                                    <div className="w-8 h-0.5 bg-[#17C3D5] mb-2"></div>
                                    <h4 className="text-2xl font-serif font-bold text-white leading-tight">{item.title}</h4>
                                    <p className="text-gray-300 text-[10px] uppercase tracking-wider">{item.angle} View</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </section>

      {/* --- NEW: LIGHTBOX MODAL --- */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 animate-in fade-in duration-300"
          onClick={() => setSelectedImage(null)}
        >
          {/* Close Button */}
          <button 
            className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Image Container */}
          <div className="relative max-w-7xl max-h-[90vh] w-full h-full flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
             <img 
               src={selectedImage} 
               alt="Full Screen View" 
               className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
             />
          </div>
        </div>
      )}

      {/* --- MEMBERSHIP FORM --- */}
      <section className="relative py-20 px-4 overflow-hidden bg-slate-50">
        <div className="absolute top-0 left-0 w-full h-full bg-[#F0F9FA] opacity-50 pointer-events-none"></div>
        <div className="absolute top-20 -left-20 w-96 h-96 bg-[#17C3D5] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute bottom-20 -right-20 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>

        <div className="w-full max-w-[95%] mx-auto relative z-10">
          <div className="bg-white rounded-[2rem] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.1)] overflow-hidden flex flex-col md:flex-row min-h-[600px]">
            {/* LEFT PANEL */}
            <div className={`md:w-5/12 transition-colors duration-500 ease-in-out p-10 md:p-14 text-white flex flex-col justify-between relative overflow-hidden ${selectedSlot && selectedSlot.status === 'Unfavorable' ? 'bg-gradient-to-br from-rose-500 to-rose-700' : 'bg-gradient-to-br from-[#17C3D5] to-[#0D94A3]'}`}>
              <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
              <div className="relative z-10">
                <div className="flex flex-wrap items-center gap-3 mb-6 opacity-90">
                  <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full px-3 py-1 border border-white/20 shadow-sm">
                      <span className="flex h-2 w-2 relative"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span></span>
                      <span className="text-[10px] font-bold tracking-widest uppercase">Flight Status</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full px-3 py-1 border border-white/20 shadow-sm transition-all duration-300 hover:bg-white/20">
                      <span className="text-sm animate-pulse">🕒</span>
                      <div className="flex flex-col leading-none">
                        <span className="text-[9px] font-bold uppercase tracking-widest opacity-80">PKT (UTC+5)</span>
                        <span className="text-xs font-bold tracking-widest font-mono">{mounted ? currentTime : "..."}</span>
                      </div>
                  </div>
                </div>

                <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight mb-4">
                  {selectedSlot ? 'Your Flight Forecast' : 'Unlock The Sky'}
                </h2>
                
                <div className="mt-8 bg-white/10 backdrop-blur-md rounded-xl p-5 border border-white/20 transition-all duration-300">
                    <div className="flex justify-between items-start mb-2">
                        <div>
                            <p className="text-[10px] uppercase tracking-wider opacity-70 mb-1">{selectedSlot ? `Forecast for ${selectedSlot.timeRange}` : 'Current Live Conditions'}</p>
                            <div className="flex items-baseline gap-2">
                                <span className="text-3xl font-bold">{displayWind}</span>
                                <span className="text-sm opacity-80">km/h Wind</span>
                            </div>
                        </div>
                        <div className="text-right">
                            <span className="text-2xl font-bold">{displayTemp}°</span>
                            <span className="text-xs block opacity-70">Lahore, PK</span>
                        </div>
                    </div>
                    <div className="bg-black/20 rounded-full h-8 flex items-center px-1 w-full mt-2 relative overflow-hidden">
                        <div className={`absolute left-0 top-0 bottom-0 ${currentConfig.color} opacity-20 w-full transition-all duration-500`}></div>
                        <span className={`w-6 h-6 rounded-full ${currentConfig.color} flex items-center justify-center text-xs text-black font-bold mr-2 shadow-sm z-10 transition-colors duration-500`}>
                            {currentConfig.icon}
                        </span>
                        <span className="text-xs font-bold uppercase tracking-wide z-10">{currentConfig.label}</span>
                    </div>
                </div>

                <div className="mt-12 pt-6 border-t border-white/20">
                    <div className="text-xs uppercase tracking-wider opacity-70 mb-4">Flight Protocol</div>
                    <div className="flex items-center gap-4 text-sm font-medium">
                        <div className="flex items-center gap-2"><span className="w-3 h-3 bg-green-400 rounded-full shadow-[0_0_10px_rgba(74,222,128,0.5)]"></span>10 Min Flight</div>
                        <span className="opacity-50 text-sm">⟶</span>
                        <div className="flex items-center gap-2"><span className="w-3 h-3 bg-yellow-400 rounded-full shadow-[0_0_10px_rgba(250,204,21,0.5)]"></span>5 Min Refuel</div>
                    </div>
                </div>
              </div>
            </div>

            {/* RIGHT PANEL: Form */}
            <div className="md:w-7/12 p-10 md:p-16 bg-white relative">
              <h3 className="text-2xl font-bold text-gray-800 mb-10 uppercase tracking-wide flex items-center gap-2">
                 <span className="w-8 h-1 bg-[#17C3D5] rounded-full"></span>
                 Application Details
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                 <div onClick={() => setMembershipType("Non-Member")} className={`cursor-pointer rounded-xl p-4 border-2 transition-all duration-300 flex flex-col items-center justify-center gap-1 text-center group ${membershipType === 'Non-Member' ? 'border-[#17C3D5] bg-[#17C3D5]/5 shadow-md scale-105' : 'border-gray-100 bg-gray-50 hover:border-gray-200'}`}>
                    <div className="flex justify-between w-full mb-1">
                        <span className={`text-[10px] font-bold uppercase tracking-widest ${membershipType === 'Non-Member' ? 'text-[#17C3D5]' : 'text-gray-400'}`}>Non-Member</span>
                        <svg className={`w-4 h-4 ${membershipType === 'Non-Member' ? 'text-[#17C3D5]' : 'text-gray-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                    </div>
                    <div className="text-xl font-bold text-gray-800">15,000 <span className="text-[10px] font-normal text-gray-500">PKR</span></div>
                 </div>
                 <div onClick={() => setMembershipType("Member")} className={`cursor-pointer rounded-xl p-4 border-2 transition-all duration-300 flex flex-col items-center justify-center gap-1 text-center group ${membershipType === 'Member' ? 'border-[#17C3D5] bg-[#17C3D5]/5 shadow-md scale-105' : 'border-gray-100 bg-gray-50 hover:border-gray-200'}`}>
                    <div className="flex justify-between w-full mb-1">
                        <span className={`text-[10px] font-bold uppercase tracking-widest ${membershipType === 'Member' ? 'text-[#17C3D5]' : 'text-gray-400'}`}>Member</span>
                        <svg className={`w-4 h-4 ${membershipType === 'Member' ? 'text-[#17C3D5]' : 'text-gray-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path></svg>
                    </div>
                    <div className="text-xl font-bold text-gray-800">5,000 <span className="text-[10px] font-normal text-gray-500">PKR</span></div>
                 </div>
                 <div onClick={() => setMembershipType("Referral")} className={`cursor-pointer rounded-xl p-4 border-2 transition-all duration-300 flex flex-col items-center justify-center gap-1 text-center group ${membershipType === 'Referral' ? 'border-[#17C3D5] bg-[#17C3D5]/5 shadow-md scale-105' : 'border-gray-100 bg-gray-50 hover:border-gray-200'}`}>
                    <div className="flex justify-between w-full mb-1">
                        <span className={`text-[10px] font-bold uppercase tracking-widest ${membershipType === 'Referral' ? 'text-[#17C3D5]' : 'text-gray-400'}`}>Referral</span>
                        <svg className={`w-4 h-4 ${membershipType === 'Referral' ? 'text-[#17C3D5]' : 'text-gray-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path></svg>
                    </div>
                    <div className="text-xl font-bold text-gray-800">7,000 <span className="text-[10px] font-normal text-gray-500">PKR</span></div>
                 </div>
              </div>

              <form className="space-y-10">
                 {membershipType === 'Member' && (
                     <div className="grid md:grid-cols-2 gap-10 p-8 bg-[#17C3D5]/5 rounded-xl border border-[#17C3D5]/20 animate-in fade-in slide-in-from-top-2 mb-10">
                        <div className="col-span-2 text-xs font-bold text-[#17C3D5] uppercase tracking-wider mb-[-10px]">Member Verification</div>
                        <div className="relative z-0 w-full group"><input type="text" name="member_number" className="block py-3 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-[#17C3D5] appearance-none focus:outline-none focus:ring-0 focus:border-[#17C3D5] peer" placeholder=" " required /><label className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-7 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#17C3D5] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-7 font-bold">Membership Number</label></div>
                        <div className="relative z-0 w-full group"><input type="text" name="name" className="block py-3 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-[#17C3D5] appearance-none focus:outline-none focus:ring-0 focus:border-[#17C3D5] peer" placeholder=" " required /><label className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-7 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#17C3D5] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-7 font-bold">Member Name</label></div>
                     </div>
                 )}
                 {membershipType === 'Referral' && (
                     <div className="grid md:grid-cols-2 gap-10 p-8 bg-[#17C3D5]/5 rounded-xl border border-[#17C3D5]/20 animate-in fade-in slide-in-from-top-2 mb-10">
                        <div className="col-span-2 text-xs font-bold text-[#17C3D5] uppercase tracking-wider mb-[-10px]">Referral Details</div>
                        <div className="relative z-0 w-full group"><input type="text" name="referral_id" className="block py-3 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-[#17C3D5] appearance-none focus:outline-none focus:ring-0 focus:border-[#17C3D5] peer" placeholder=" " required /><label className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-7 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#17C3D5] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-7">Referral Membership No.</label></div>
                         <div className="relative z-0 w-full group"><input type="text" name="referral_name" className="block py-3 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-[#17C3D5] appearance-none focus:outline-none focus:ring-0 focus:border-[#17C3D5] peer" placeholder=" " required /><label className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-7 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#17C3D5] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-7">Referral Member Name</label></div>
                     </div>
                 )}
                {(membershipType === 'Non-Member' || membershipType === 'Referral') && (
                    <div className="relative z-0 w-full group animate-in fade-in slide-in-from-top-1 mb-10">
                        <input type="text" name="name" className="block py-3 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#17C3D5] peer" placeholder=" " required />
                        <label className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-7 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#17C3D5] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-7">Applicant Full Name</label>
                    </div>
                )}
                <div className="grid grid-cols-2 gap-8 mb-10">
                      <div className="relative z-0 w-full group"><input type="text" name="age" className="block py-3 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#17C3D5] peer" placeholder=" " /><label className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-7 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#17C3D5] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-7">Age</label></div>
                      <div className="relative z-0 w-full group"><input type="text" name="occupation" className="block py-3 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#17C3D5] peer" placeholder=" " /><label className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-7 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#17C3D5] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-7">Occupation</label></div>
                </div>
                <div className="grid md:grid-cols-2 gap-8 mb-10">
                   <div className="relative z-0 w-full group"><input type="text" name="organization" className="block py-3 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#17C3D5] peer" placeholder=" " /><label className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-7 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#17C3D5] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-7">Organization</label></div>
                   <div className="relative z-0 w-full group"><input type="text" name="designation" className="block py-3 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#17C3D5] peer" placeholder=" " /><label className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-7 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#17C3D5] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-7">Designation</label></div>
                </div>
                 <div className="grid md:grid-cols-2 gap-8 mb-10">
                   <div className="relative z-0 w-full group"><div className="flex items-end"><span className="text-sm text-gray-500 border-b-2 border-gray-300 py-3 pr-2 mr-2">PK +92</span><div className="relative w-full"><input type="tel" name="phone" className="block py-3 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#17C3D5] peer" placeholder=" " /><label className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-7 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#17C3D5] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-7">Phone Number</label></div></div></div>
                   <div className="relative z-0 w-full group"><input type="email" name="email" className="block py-3 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#17C3D5] peer" placeholder=" " required /><label className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-7 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#17C3D5] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-7">Email Address</label></div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-8 mb-10">
                  <div className="relative z-0 w-full group">
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 ml-1">Select Flight Date</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <svg className="h-6 w-6 text-[#17C3D5]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                      </div>
                      <select value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} className="block w-full pl-12 pr-10 py-4 text-sm font-semibold text-gray-700 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#17C3D5]/50 focus:border-[#17C3D5] focus:bg-white transition-all duration-200 appearance-none cursor-pointer shadow-sm hover:border-[#17C3D5]/50">
                        {availableDates.map((date, idx) => (
                          <option key={idx} value={date.value}>{date.label}</option>
                        ))}
                      </select>
                      <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none"><svg className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg></div>
                    </div>
                  </div>
                  <div className="relative z-0 w-full group">
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 ml-1">Select Preferred Flight Slot</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <svg className={`h-6 w-6 transition-colors duration-300 ${selectedSlot?.status === 'Unfavorable' ? 'text-rose-500' : 'text-[#17C3D5]'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      </div>
                      <select value={selectedSlot ? selectedSlot.id : ""} onChange={(e) => { const slot = flightSchedule.find(s => s.id === e.target.value) || null; setSelectedSlot(slot); }} className={`block w-full pl-12 pr-10 py-4 text-sm font-semibold bg-gray-50 border rounded-xl focus:ring-2 focus:bg-white transition-all duration-200 appearance-none cursor-pointer shadow-sm ${selectedSlot?.status === 'Unfavorable' ? 'text-rose-700 border-rose-200 focus:ring-rose-500/50 focus:border-rose-500' : 'text-gray-700 border-gray-200 focus:ring-[#17C3D5]/50 focus:border-[#17C3D5] hover:border-[#17C3D5]/50'}`}>
                        <option value="">-- View Available Slots --</option>
                        {flightSchedule.map((slot) => (
                          <option key={slot.id} value={slot.id} className="text-gray-900">{slot.timeRange}</option>
                        ))}
                      </select>
                      <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none"><svg className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg></div>
                    </div>
                  </div>
                </div>

                {selectedSlot && (<div className={`mt-6 p-4 rounded-xl border-l-4 transition-all duration-300 animate-in fade-in slide-in-from-top-1 shadow-sm mb-10 ${selectedSlot.status === 'Unfavorable' ? 'bg-red-50 border-red-500 text-red-800' : 'bg-emerald-50 border-emerald-500 text-emerald-800'}`}><div className="flex items-start gap-3"><span className="text-2xl leading-none mt-0.5">{selectedSlot.status === 'Unfavorable' ? '⚠️' : '✅'}</span><div><p className="font-bold text-sm uppercase tracking-wider">Forecast: {selectedSlot.windSpeed} km/h ({selectedSlot.status})</p><p className="text-xs leading-relaxed mt-1 opacity-90">{selectedSlot.status === 'Unfavorable' ? "Conditions are unfavorable. Please choose another slot." : "Weather conditions are favorable for flight."}</p></div></div></div>)}

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                   <div className="relative z-0 w-full group"><input type="text" name="city" className="block py-3 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#17C3D5] peer" placeholder=" " /><label className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-7 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#17C3D5] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-7">City</label></div>
                   <div className="relative z-0 w-full group"><input type="text" name="query" className="block py-3 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#17C3D5] peer" placeholder=" " /><label className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-7 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#17C3D5] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-7">Your Query</label></div>
                </div>

                {/* --- CHECKOUT SECTION --- */}
                <div className="mt-16 pt-12 border-t border-dashed border-gray-300">
                    <h4 className="text-sm font-bold text-gray-800 uppercase tracking-widest mb-8 flex items-center gap-3">
                        <span className="w-3 h-3 rounded-full bg-[#17C3D5]"></span>
                        Checkout Details
                    </h4>
                    <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 shadow-sm relative overflow-hidden">
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#17C3D5]/5 rounded-full blur-3xl"></div>
                        <div className="relative z-10">
                            <div className="flex justify-between items-center mb-8">
                                <div><p className="text-[11px] uppercase text-gray-400 font-bold tracking-wider mb-1">Billed To</p><p className="text-base font-bold text-gray-800">{membershipType} Applicant</p></div>
                                <div className="text-right"><p className="text-[11px] uppercase text-gray-400 font-bold tracking-wider mb-1">Invoice ID</p><p className="text-base font-mono text-gray-600">#BWR-{mounted ? invoiceId : "..."}</p></div>
                            </div>
                            <div className="flex justify-between items-center mb-4 text-base"><span className="text-gray-600 font-medium">Flight Ticket ({membershipType})</span><span className="font-mono font-bold text-gray-900">{currentPrice.toLocaleString()} PKR</span></div>
                            <div className="w-full h-px bg-gray-300 my-6 border-t border-dashed"></div>
                            <div className="flex justify-between items-end"><span className="text-base font-bold text-gray-500 uppercase tracking-wider">Total Amount</span><div className="text-right"><span className="text-4xl font-black text-[#17C3D5] leading-none">{currentPrice.toLocaleString()}</span><span className="text-sm font-bold text-gray-400 ml-2">PKR</span></div></div>
                        </div>
                    </div>

                    <div className="mt-10">
                        <label className="block text-xs font-bold text-gray-400 mb-4 uppercase tracking-wider">Select Payment Method</label>
                        <div className="grid grid-cols-3 gap-4">
                            <div onClick={() => setPaymentMethod("Card")} className={`border rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 ${paymentMethod === 'Card' ? 'border-[#17C3D5] bg-[#17C3D5]/10 text-[#17C3D5] shadow-sm' : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-500'}`}><span className="text-3xl mb-2">💳</span><span className="text-[11px] font-bold uppercase tracking-wide">Card</span></div>
                            <div onClick={() => setPaymentMethod("Bank")} className={`border rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 ${paymentMethod === 'Bank' ? 'border-[#17C3D5] bg-[#17C3D5]/10 text-[#17C3D5] shadow-sm' : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-500'}`}><span className="text-3xl mb-2">🏦</span><span className="text-[11px] font-bold uppercase tracking-wide">Transfer</span></div>
                            <div onClick={() => setPaymentMethod("Cash")} className={`border rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 ${paymentMethod === 'Cash' ? 'border-[#17C3D5] bg-[#17C3D5]/10 text-[#17C3D5] shadow-sm' : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-500'}`}><span className="text-3xl mb-2">💵</span><span className="text-[11px] font-bold uppercase tracking-wide">Cash</span></div>
                        </div>
                    </div>
                </div>

                <div className="pt-12">
                  <button type="submit" disabled={selectedSlot?.status === 'Unfavorable'} className={`group relative w-full flex justify-center py-5 px-6 border border-transparent text-base font-bold rounded-2xl text-white transition-all duration-300 shadow-xl overflow-hidden uppercase tracking-[0.15em] ${selectedSlot?.status === 'Unfavorable' ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#17C3D5] hover:bg-[#13a0af] hover:shadow-[#17C3D5]/50 hover:-translate-y-0.5'}`}>
                    <span className="relative z-10 flex items-center gap-2">
                        {selectedSlot?.status === 'Unfavorable' ? (<><span>Flight Grounded</span><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.401 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z" clipRule="evenodd" /></svg></>) : (<><span>Pay {currentPrice.toLocaleString()} PKR & Submit</span><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 group-hover:translate-x-1 transition-transform"><path fillRule="evenodd" d="M12.97 3.97a.75.75 0 011.06 0l7.5 7.5a.75.75 0 010 1.06l-7.5 7.5a.75.75 0 11-1.06-1.06l6.22-6.22H3a.75.75 0 010-1.5h16.19l-6.22-6.22a.75.75 0 010-1.06z" clipRule="evenodd" /></svg></>)}
                    </span>
                    {selectedSlot?.status !== 'Unfavorable' && <div className="absolute inset-0 h-full w-full scale-0 rounded-2xl transition-all duration-500 group-hover:scale-150 group-hover:bg-white/20 origin-center"></div>}
                  </button>
                  <p className="text-center text-xs font-medium text-gray-400 mt-6">By submitting you agree to our terms of service regarding membership data processing.</p>
                </div>

              </form>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}