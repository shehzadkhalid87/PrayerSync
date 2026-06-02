import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Icons = {
  LayoutDashboard: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
    </svg>
  ),
  Calendar: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  Video: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  ),
  Clock: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 2m6-2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Users: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  ),
  Settings: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  Bell: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
    </svg>
  ),
  Search: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  ),
  Plus: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
    </svg>
  ),
  Shield: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  Flame: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.99 7.99 0 0120 13a7.98 7.98 0 01-2.343 5.657z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.879 16.121A3 3 0 1012.015 11L11 14l.879 2.121z" />
    </svg>
  ),
  AlertTriangle: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  ),
  CheckCircle: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  MapPin: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  X: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  )
};

const prayers = [
  { name: "Fajr", time: "5:12 AM", status: "passed" },
  { name: "Dhuhr", time: "12:28 PM", status: "current" },
  { name: "Asr", time: "3:45 PM", status: "next" },
  { name: "Maghrib", time: "6:32 PM", status: "upcoming" },
  { name: "Isha", time: "7:58 PM", status: "upcoming" },
];

const sidebarItems = [
  { label: "Dashboard", path: "/dashboard", icon: <Icons.LayoutDashboard className="w-5 h-5" /> },
  { label: "Calendar", path: "/dashboard#calendar", icon: <Icons.Calendar className="w-5 h-5" /> },
  { label: "Meetings", path: "/add-meeting", icon: <Icons.Video className="w-5 h-5" /> },
  { label: "Prayer Times", path: "/dashboard#prayer-times", icon: <Icons.Clock className="w-5 h-5" /> },
  { label: "Team", path: "/dashboard#team", icon: <Icons.Users className="w-5 h-5" /> },
  { label: "Settings", path: "/dashboard#settings", icon: <Icons.Settings className="w-5 h-5" /> },
];

const rescheduleOptions = ["4:30 PM", "2:00 PM", "5:15 PM"];

function DashboardPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const savedUser = localStorage.getItem("prayersyncUser");
  const user = savedUser ? JSON.parse(savedUser) : { name: "Guest User", subscriptionPlan: "Free" };
  
  const [meetings, setMeetings] = useState(() => {
    const saved = localStorage.getItem("prayersyncMeetings");
    return saved ? JSON.parse(saved) : [];
  });

  const [isRescheduleOpen, setIsRescheduleOpen] = useState(false);
  const [activeConflictId, setActiveConflictId] = useState(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [successToast, setSuccessToast] = useState(false);

  useEffect(() => {
    localStorage.setItem("prayersyncMeetings", JSON.stringify(meetings));
  }, [meetings]);

  const timeline = [
    ...meetings,
    { time: "12:28 PM", title: "Dhuhr Prayer", meta: "Blocked", status: "prayer" },
    { time: "3:45 PM", title: "Asr Prayer", meta: "Blocked", status: "prayer" },
  ].sort((a, b) => {
    const timeA = new Date(`2026/01/01 ${a.time.replace(" AM", "AM").replace(" PM", "PM")}`);
    const timeB = new Date(`2026/01/01 ${b.time.replace(" AM", "AM").replace(" PM", "PM")}`);
    return timeA - timeB;
  });

  const logout = () => {
    localStorage.removeItem("prayersyncToken");
    localStorage.removeItem("prayersyncUser");
    navigate("/login");
  };

  const handleReschedule = (id) => {
    setActiveConflictId(id);
    setIsRescheduleOpen(true);
  };

  const confirmReschedule = () => {
    setMeetings(prev => prev.map(m => 
      m.id === activeConflictId 
        ? { ...m, time: selectedTime, status: "safe", meta: "Rescheduled - conflict avoided" } 
        : m
    ));
    setIsRescheduleOpen(false);
    setSelectedTime("");
    setSuccessToast(true);
    setTimeout(() => setSuccessToast(false), 3000);
  };

  const activeConflict = meetings.find(m => m.status === "conflict");

  // Get current day for calendar highlighting
  const currentDay = new Date().getDate();

  return (
    <main className="min-h-screen bg-[#F8F9FA] text-[#1A1A1A] lg:flex">
      {/* Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-[240px] flex-col border-r border-[#E5E7EB] bg-white lg:flex">
        <div className="flex h-16 items-center border-b border-[#E5E7EB] px-6">
          <Link className="flex items-center gap-3" to="/">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-[#1B6B3A] text-white font-bold">C</div>
            <p className="font-bold text-xl tracking-tight">PrayerSync</p>
          </Link>
        </div>
        
        <nav className="mt-6 flex-1 px-3 space-y-1">
          {sidebarItems.map((item) => {
            const isActive = location.pathname === item.path.split('#')[0] && (item.path.includes('#') ? location.hash === item.path.split('#')[1] : !location.hash);
            return (
              <Link 
                key={item.label} 
                to={item.path} 
                className={`flex items-center gap-3 h-11 px-3 rounded-lg font-medium transition-all duration-200 ${
                  isActive 
                  ? "bg-[#1B6B3A] text-white shadow-sm" 
                  : "text-[#4B5563] hover:bg-[#E8F5E9] hover:text-[#1B6B3A]"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#E5E7EB]">
          <div className="flex items-center gap-3 p-2 rounded-xl bg-slate-50 border border-slate-100">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-[#1B6B3A] font-bold text-white uppercase">
              {user.name?.[0] || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold truncate">{user.name}</p>
              <span className="inline-block rounded-full bg-[#FEF3C7] px-2 py-0.5 text-[10px] font-bold text-[#92400E] uppercase">
                {user.subscriptionPlan} Plan
              </span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <section className="flex-1 min-w-0">
        <header className="sticky top-0 z-30 h-16 border-b border-[#E5E7EB] bg-white px-6 flex items-center justify-between">
          <h1 className="text-xl font-bold">Dashboard</h1>
          
          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Icons.Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                className="h-10 w-[320px] rounded-lg border border-[#E5E7EB] bg-slate-50 pl-10 pr-4 text-sm outline-none focus:border-[#1B6B3A] focus:ring-4 focus:ring-[#E8F5E9] transition-all" 
                placeholder="Search meetings..." 
              />
            </div>
            
            <button 
              className="relative grid h-10 w-10 place-items-center rounded-lg border border-[#E5E7EB] bg-white transition hover:bg-[#E8F5E9] hover:text-[#1B6B3A]" 
              onClick={() => setShowNotifications(true)} 
              type="button"
            >
              <Icons.Bell className="w-5 h-5" />
              {activeConflict && <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-red-600 ring-2 ring-white"></span>}
            </button>
            
            <button 
              className="flex items-center gap-2 rounded-lg bg-[#1B6B3A] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#14522c] shadow-sm" 
              onClick={() => navigate("/add-meeting")} 
              type="button"
            >
              <Icons.Plus className="w-4 h-4" /> Add Meeting
            </button>

            <button 
              className="rounded-lg border border-[#E5E7EB] px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-50" 
              onClick={logout} 
              type="button"
            >
              Logout
            </button>
          </div>
        </header>

        <div className="p-6 space-y-6 max-w-7xl mx-auto">
          {/* Empty State */}
          {meetings.length === 0 && (
            <section className="py-20 text-center bg-white rounded-2xl border border-[#E5E7EB] shadow-sm">
               <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#E8F5E9] text-[#1B6B3A] mb-4">
                 <Icons.Calendar className="w-8 h-8" />
               </div>
               <h2 className="text-2xl font-bold text-slate-900">Your schedule is empty</h2>
               <p className="mt-2 text-slate-500 max-w-sm mx-auto">Add your first meeting to see PrayerSync in action and protect your prayer times.</p>
               <button 
                  className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#1B6B3A] px-6 py-3 font-bold text-white shadow-lg hover:scale-105 transition-all"
                  onClick={() => navigate("/add-meeting")}
               >
                 <Icons.Plus className="w-5 h-5" /> Add Meeting
               </button>
            </section>
          )}

          {/* Conflict Alert Card */}
          {activeConflict && (
            <article className="rounded-xl border-l-4 border-[#F59E0B] bg-[#FEF3C7] p-5 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-white/50 text-[#92400E]">
                   <Icons.AlertTriangle className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h2 className="font-bold text-[#92400E]">1 Meeting Conflict Detected</h2>
                  <p className="mt-1 text-sm text-[#92400E]/80">Your {activeConflict.title} at {activeConflict.time} overlaps with Asr prayer (3:45 PM).</p>
                  <button 
                    className="mt-4 rounded-lg bg-[#1B6B3A] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#14522c] shadow-sm" 
                    onClick={() => handleReschedule(activeConflict.id)} 
                    type="button"
                  >
                    Reschedule Now
                  </button>
                </div>
              </div>
            </article>
          )}

          {/* Stats Grid */}
          <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Meetings Today", value: meetings.length, icon: <Icons.Calendar className="w-5 h-5 text-blue-600" />, bgColor: "bg-blue-50" },
              { label: "Conflicts Avoided", value: meetings.filter(m => m.meta.includes("avoided")).length, icon: <Icons.Shield className="w-5 h-5 text-[#1B6B3A]" />, bgColor: "bg-[#E8F5E9]" },
              { label: "Upcoming Meetings", value: meetings.length, icon: <Icons.Calendar className="w-5 h-5 text-purple-600" />, bgColor: "bg-purple-50" },
              { label: "Prayer Streak", value: "0 days", icon: <Icons.Flame className="w-5 h-5 text-orange-600" />, bgColor: "bg-orange-50" },
            ].map((stat) => (
              <article className="rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-sm hover:shadow-md transition-shadow" key={stat.label}>
                <div className="flex items-center justify-between">
                  <div className={`grid h-10 w-10 place-items-center rounded-xl ${stat.bgColor}`}>
                    {stat.icon}
                  </div>
                </div>
                <p className="mt-4 text-3xl font-extrabold">{stat.value}</p>
                <p className="text-sm font-medium text-slate-500">{stat.label}</p>
              </article>
            ))}
          </section>

          {/* Prayer Times Widget */}
          <section className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm" id="prayer-times">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-lg font-bold">Today's Prayer Times</h2>
              <div className="flex items-center gap-1 text-sm font-medium text-[#1B6B3A]">
                 <Icons.MapPin className="w-4 h-4" /> Lahora, Pakistan
              </div>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {prayers.map((p) => (
                <div 
                  key={p.name} 
                  className={`rounded-xl p-4 transition-all ${
                    p.status === "next" 
                    ? "border-2 border-[#C9A84C] bg-white shadow-sm ring-4 ring-[#FEF3C7]" 
                    : p.status === "passed" || p.status === "current"
                    ? "bg-slate-50 opacity-60" 
                    : "bg-[#E8F5E9] text-[#1B6B3A]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{p.name}</p>
                    {(p.status === "passed" || p.status === "current") && <Icons.CheckCircle className="w-3 h-3 text-green-600" />}
                    {p.status === "next" && <span className="rounded-full bg-[#C9A84C] px-2 py-0.5 text-[8px] font-bold text-white uppercase">Next</span>}
                  </div>
                  <p className="text-2xl font-extrabold">{p.time}</p>
                  <p className="mt-2 text-[10px] font-bold text-slate-400 uppercase tracking-tight">
                    {p.status === "next" ? "Starting Soon" : p.status === "current" ? "It's Dhuhr Time" : p.status}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {meetings.length > 0 && (
            <div className="grid gap-6 xl:grid-cols-[1fr_400px]">
              {/* Timeline */}
              <article className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold mb-6">Today's Schedule</h2>
                <div className="space-y-4">
                  {timeline.map((item, idx) => (
                    <div 
                      key={`${item.time}-${idx}`} 
                      className={`flex items-start gap-4 p-4 rounded-xl border transition-all ${
                        item.status === "conflict" 
                        ? "border-red-100 bg-red-50" 
                        : item.status === "prayer" 
                        ? "border-[#E8F5E9] bg-[#E8F5E9]/50" 
                        : "border-slate-50 hover:bg-slate-50"
                      }`}
                    >
                      <p className="w-20 text-sm font-bold text-slate-400 mt-1">{item.time}</p>
                      <div className="relative flex-1">
                        <div className={`absolute -left-6 top-2 h-3 w-3 rounded-full ring-4 ring-white ${
                          item.status === "conflict" ? "bg-red-500" : item.status === "prayer" ? "bg-[#C9A84C]" : "bg-[#1B6B3A]"
                        }`}></div>
                        <h3 className="font-bold text-slate-900">{item.title}</h3>
                        <p className={`text-xs mt-1 font-medium ${item.status === "conflict" ? "text-red-600" : "text-slate-500"}`}>
                          {item.meta}
                        </p>
                        {item.status === "conflict" && (
                          <div className="mt-4 flex gap-2">
                            <button 
                              className="rounded-lg bg-[#1B6B3A] px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-[#14522c]" 
                              onClick={() => handleReschedule(item.id)} 
                              type="button"
                            >
                              Reschedule
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </article>

              {/* Calendar / Mini Widgets */}
              <div className="space-y-6">
                <section className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm" id="calendar">
                  <h2 className="text-lg font-bold mb-4">Calendar</h2>
                  <div className="grid grid-cols-7 gap-1 text-center mb-2">
                    {["S", "M", "T", "W", "T", "F", "S"].map(d => <span key={d} className="text-[10px] font-bold text-slate-400">{d}</span>)}
                  </div>
                  <div className="grid grid-cols-7 gap-1">
                    {Array.from({ length: 31 }).map((_, i) => {
                      const day = i + 1;
                      // Check if there's a meeting on this day (mocked for demo logic)
                      // In a real app, you'd check meeting.date against current month/year/day
                      const hasMeeting = meetings.some(m => {
                         const mDate = new Date(m.date);
                         return mDate.getDate() === day;
                      });
                      
                      return (
                        <div 
                          key={i} 
                          className={`relative h-9 grid place-items-center rounded-lg text-sm font-medium cursor-pointer transition-colors ${
                            day === currentDay ? "bg-[#1B6B3A] text-white shadow-md" : "hover:bg-slate-100"
                          }`}
                        >
                          {day}
                          {hasMeeting && (
                            <span className={`absolute bottom-1 h-1 w-1 rounded-full ${day === currentDay ? 'bg-white' : 'bg-[#1B6B3A]'}`}></span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Success Toast */}
      {successToast && (
        <div className="fixed top-6 right-6 z-[100] animate-fade-left flex items-center gap-3 bg-white border-2 border-green-500 rounded-xl px-5 py-4 shadow-2xl">
           <Icons.CheckCircle className="w-6 h-6 text-green-600" />
           <p className="font-bold text-slate-900">Meeting rescheduled successfully!</p>
        </div>
      )}

      {/* Reschedule Modal */}
      {isRescheduleOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/60 backdrop-blur-sm px-4" onClick={() => setIsRescheduleOpen(false)}>
          <section className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl animate-scale-up" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xl font-bold text-slate-900">Choose New Meeting Time</h2>
              <button onClick={() => setIsRescheduleOpen(false)} className="text-slate-400 hover:text-slate-600"><Icons.X className="w-5 h-5" /></button>
            </div>
            <p className="text-sm font-medium text-slate-500">Pick one of these conflict-free time slots.</p>
            
            <div className="mt-8 grid gap-3">
              {rescheduleOptions.map((option) => (
                <button 
                  className={`flex items-center justify-between rounded-xl border-2 px-5 py-4 text-left font-bold transition-all ${
                    selectedTime === option 
                    ? "border-[#1B6B3A] bg-[#E8F5E9] text-[#1B6B3A] shadow-sm" 
                    : "border-slate-100 hover:border-[#1B6B3A]/30 hover:bg-slate-50"
                  }`} 
                  key={option} 
                  onClick={() => setSelectedTime(option)} 
                  type="button"
                >
                  <span>{option}</span>
                  {selectedTime === option && <Icons.CheckCircle className="w-5 h-5" />}
                </button>
              ))}
            </div>

            <div className="mt-10 flex gap-3">
               <button 
                className="flex-1 rounded-xl border border-slate-200 px-4 py-4 font-bold text-slate-500 hover:bg-slate-50 transition-colors" 
                onClick={() => setIsRescheduleOpen(false)} 
                type="button"
              >
                Cancel
              </button>
              <button 
                className="flex-1 rounded-xl bg-[#1B6B3A] px-4 py-4 font-bold text-white disabled:opacity-50 shadow-lg hover:bg-[#14522c] transition-all hover:scale-[1.02] active:scale-[0.98]" 
                disabled={!selectedTime} 
                onClick={confirmReschedule} 
                type="button"
              >
                Confirm Reschedule
              </button>
            </div>
          </section>
        </div>
      )}

      {/* Notifications Drawer Mock */}
      {showNotifications && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/20 backdrop-blur-sm" onClick={() => setShowNotifications(false)}>
          <div className="h-full w-full max-w-sm bg-white shadow-2xl animate-fade-left p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold">Notifications</h2>
              <button onClick={() => setShowNotifications(false)} className="text-slate-400 hover:text-slate-600"><Icons.X className="w-6 h-6" /></button>
            </div>
            <div className="space-y-4">
               <div className="p-4 rounded-xl bg-slate-50 text-slate-500 text-sm font-medium text-center italic">
                 No new notifications
               </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default DashboardPage;
