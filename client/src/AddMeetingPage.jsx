import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

// Standard Heroicons-style SVGs
const Icons = {
  FileText: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  ),
  Calendar: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  Clock: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 2m6-2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Timer: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 2m6-2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Users: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  ),
  AlignLeft: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
    </svg>
  ),
  ArrowRight: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
  ),
  ChevronLeft: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
  ),
  CheckCircle: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  AlertTriangle: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  )
};

const suggestions = ["4:30 PM", "2:00 PM", "5:15 PM"];

function AddMeetingPage() {
  const navigate = useNavigate();
  const [result, setResult] = useState(null);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [duration, setDuration] = useState("1 hour");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedSuggestion, setSelectedSuggestion] = useState("");

  const checkMeeting = (event) => {
    event.preventDefault();
    setIsLoading(true);
    setSelectedSuggestion("");
    
    // Simulate API delay / Conflict check logic
    setTimeout(() => {
      // Dummy check: conflicts between 3:30 PM and 4:15 PM (Asr range)
      setResult(time >= "15:30" && time <= "16:15" ? "conflict" : "safe");
      setIsLoading(false);
    }, 800)
  };

  const scheduleMeeting = () => {
    const saved = localStorage.getItem("prayersyncMeetings");
    const meetings = saved ? JSON.parse(saved) : [];
    
    // Convert 24h to 12h for display
    const [h, m] = time.split(':');
    const displayTime = new Date(0, 0, 0, h, m).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

    const newMeeting = {
      id: Date.now(),
      title,
      date,
      time: displayTime,
      meta: duration,
      status: "safe"
    };

    localStorage.setItem("prayersyncMeetings", JSON.stringify([...meetings, newMeeting]));
    navigate("/dashboard");
  };

  const applySuggestion = (suggestion) => {
    const nextTime = suggestion === "4:30 PM" ? "16:30" : suggestion === "2:00 PM" ? "14:00" : "17:15";
    setTime(nextTime);
    setSelectedSuggestion(suggestion);
    setResult("safe");
  };

  return (
    <main className="min-h-screen bg-[#F8F9FA] px-5 py-12 text-[#1A1A1A]">
      <section className="mx-auto max-w-[680px]">
        <div className="mb-8 flex items-center justify-between">
          <Link className="flex items-center gap-2 text-sm font-bold text-[#1B6B3A] hover:opacity-80 transition-opacity" to="/dashboard">
            <Icons.ChevronLeft className="w-5 h-5" /> Back to Dashboard
          </Link>
          <div className="text-right">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400">PrayerSync</p>
            <h1 className="font-jakarta text-3xl font-extrabold text-slate-900 mt-1">Add Meeting</h1>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E5E7EB] p-8 shadow-sm">
          <form className="grid gap-8" onSubmit={checkMeeting}>
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-bold text-[#1A1A1A]">
                <Icons.FileText className="w-4 h-4 text-[#1B6B3A]" /> Meeting Title
              </label>
              <input 
                className="w-full h-12 rounded-xl border border-slate-200 bg-white px-4 outline-none transition-all focus:border-[#1B6B3A] focus:ring-4 focus:ring-[#E8F5E9] font-medium" 
                placeholder="e.g. Sales call or Team sync" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required 
              />
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-sm font-bold text-[#1A1A1A]">
                  <Icons.Calendar className="w-4 h-4 text-[#1B6B3A]" /> Date
                </label>
                <input 
                  className="w-full h-12 rounded-xl border border-slate-200 bg-white px-4 outline-none transition-all focus:border-[#1B6B3A] focus:ring-4 focus:ring-[#E8F5E9] font-medium" 
                  required 
                  type="date" 
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>

              <div className="space-y-3">
                <label className="flex items-center gap-2 text-sm font-bold text-[#1A1A1A]">
                  <Icons.Clock className="w-4 h-4 text-[#1B6B3A]" /> Start Time
                </label>
                <input 
                  className="w-full h-12 rounded-xl border border-slate-200 bg-white px-4 outline-none transition-all focus:border-[#1B6B3A] focus:ring-4 focus:ring-[#E8F5E9] font-medium" 
                  onChange={(event) => { setTime(event.target.value); setResult(null); }} 
                  required 
                  type="time" 
                  value={time} 
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-bold text-[#1A1A1A]">
                <Icons.Timer className="w-4 h-4 text-[#1B6B3A]" /> Duration
              </label>
              <div className="flex flex-wrap gap-2">
                {["30 minutes", "1 hour", "2 hours", "3 hours"].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDuration(d)}
                    className={`px-6 py-3 rounded-full text-sm font-bold transition-all border-2 ${
                      duration === d 
                      ? "bg-[#1B6B3A] border-[#1B6B3A] text-white shadow-md" 
                      : "bg-white border-slate-100 text-slate-500 hover:border-[#1B6B3A]/30"
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <button 
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#1B6B3A] h-[52px] text-lg font-extrabold text-white transition-all hover:scale-[1.02] hover:bg-[#14522c] shadow-lg disabled:opacity-70 disabled:scale-100" 
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? "Checking..." : "Check For Prayer Conflicts →"}
            </button>
          </form>
        </div>

        <div className="mt-8 space-y-4">
          {result === "safe" && (
            <article className="rounded-2xl border-2 border-green-500 bg-green-50 p-8 shadow-sm animate-fade-up">
              <div className="flex items-start gap-5">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-green-500 text-white shadow-lg">
                   <Icons.CheckCircle className="w-7 h-7" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-extrabold text-green-800">No Prayer Conflicts!</h2>
                  <p className="mt-1 font-medium text-green-700/80">This time works perfectly with your prayer schedule.</p>
                  <button 
                    className="mt-6 rounded-xl bg-green-600 px-8 py-4 font-bold text-white transition-all hover:scale-[1.05] hover:bg-green-700 shadow-md active:scale-95" 
                    onClick={scheduleMeeting} 
                    type="button"
                  >
                    Schedule Meeting
                  </button>
                </div>
              </div>
            </article>
          )}

          {result === "conflict" && (
            <article className="rounded-2xl border-2 border-amber-500 bg-amber-50 p-8 shadow-sm animate-fade-up">
              <div className="flex items-start gap-5">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-amber-500 text-white shadow-lg">
                   <Icons.AlertTriangle className="w-7 h-7" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-extrabold text-amber-900">Asr Prayer Conflict Detected</h2>
                  <p className="mt-1 font-medium text-amber-800/80">Your meeting overlaps with Asr prayer at 3:45 PM.</p>
                  <div className="mt-8">
                    <p className="text-sm font-bold text-amber-900 uppercase tracking-widest mb-4">Suggested Times:</p>
                    <div className="flex flex-wrap gap-3">
                      {suggestions.map((suggestion) => (
                        <button 
                          className="rounded-xl bg-white px-6 py-3 font-bold text-[#1B6B3A] shadow-sm transition-all hover:scale-[1.05] hover:shadow-md border border-amber-200" 
                          key={suggestion} 
                          onClick={() => applySuggestion(suggestion)} 
                          type="button"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          )}
        </div>
      </section>
    </main>
  );
}

export default AddMeetingPage;
