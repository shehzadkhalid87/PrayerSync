import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// Standard Heroicons-style SVGs for consistent UI without external dependencies
const Icons = {
  Moon: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
  ),
  Calendar: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  Bell: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
    </svg>
  ),
  Users: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  ),
  CheckCircle: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  ArrowRight: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
  ),
  Star: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.382-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
    </svg>
  ),
  Shield: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  Globe: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
    </svg>
  ),
  Play: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
    </svg>
  ),
  Lightbulb: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.674a1 1 0 01.992.883l.19 1.714a1 1 0 01-.992 1.103H9.473a1 1 0 01-.992-1.103l.19-1.714a1 1 0 01.992-.883zM12 3a7 7 0 00-7 7c0 1.582.528 3.008 1.414 4.141L12 21l5.586-6.859A6.996 6.996 0 0019 10a7 7 0 00-7-7z" />
    </svg>
  ),
  CalendarCheck: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2zM9 16l2 2 4-4" />
    </svg>
  ),
  MessageCircle: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
  ),
  ChevronDown: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  ),
  Menu: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  ),
  X: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
  AlertTriangle: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  ),
  Zap: (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  )
};

const companies = ["Noor Labs", "Barakah Co", "Crescent VC", "HalalPay", "Ummah Health"];

const steps = [
  {
    icon: <Icons.Calendar className="w-8 h-8 text-[#1B6B3A]" />,
    number: "1",
    title: "Add Your Meeting",
    text: "Simply enter your meeting details like any normal calendar.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1B6B3A" strokeWidth="1.5">
        <path d="M3 21h18M4 21V10l8-7 8 7v11M9 21v-6h6v6" />
        <path d="M12 3c-1 0-2 1-2 2s1 2 2 2 2-1 2-2-1-2-2-2z" />
      </svg>
    ),
    number: "2",
    title: "We Check Prayer Times",
    text: "PrayerSync automatically checks all 5 daily prayer times for your exact location.",
  },
  {
    icon: <Icons.CheckCircle className="w-8 h-8 text-[#1B6B3A]" />,
    number: "3",
    title: "Get Perfect Schedule",
    text: "Receive conflict-free time slots that respect your prayers and your business.",
  },
];

const features = [
  {
    icon: <Icons.Moon className="w-6 h-6 text-[#1B6B3A]" />,
    title: "Prayer Conflict Detection",
    text: "Automatically blocks all 5 daily prayers including Friday Jummah.",
  },
  {
    icon: <Icons.Lightbulb className="w-6 h-6 text-[#1B6B3A]" />,
    title: "Smart Rescheduling",
    text: "AI suggests 3 perfect alternative time slots when conflicts are detected.",
  },
  {
    icon: <Icons.CalendarCheck className="w-6 h-6 text-[#1B6B3A]" />,
    title: "Calendar Sync",
    text: "Connects with Google Calendar and Outlook seamlessly.",
  },
  {
    icon: <Icons.MessageCircle className="w-6 h-6 text-[#1B6B3A]" />,
    title: "WhatsApp Alerts",
    text: "Get instant WhatsApp notifications for meeting reminders and conflicts.",
  },
  {
    icon: <Icons.Star className="w-6 h-6 text-[#1B6B3A]" />,
    title: "Ramadan Mode",
    text: "Special mode that adds Suhoor, Iftar and Taraweeh to blocked times.",
  },
  {
    icon: <Icons.Users className="w-6 h-6 text-[#1B6B3A]" />,
    title: "Team Scheduling",
    text: "Schedule meetings across your entire Muslim team effortlessly.",
  },
];

const testimonials = [
  {
    quote: "PrayerSync completely changed how I run my business. I never have to worry about missing Asr during client calls anymore.",
    name: "Ahmed Hassan",
    role: "CEO, Dubai",
    initials: "AH"
  },
  {
    quote: "The Ramadan mode is absolutely incredible. It automatically adjusted all my meetings around Iftar time.",
    name: "Fatima Al-Rashid",
    role: "Entrepreneur",
    initials: "FR"
  },
  {
    quote: "As a Muslim doctor, this app saves me from the daily stress of managing prayers and patient appointments.",
    name: "Dr. Omar Malik",
    role: "Lahore",
    initials: "OM"
  },
];

const planCards = [
  {
    name: "FREE",
    price: "$0",
    caption: "Perfect to get started",
    button: "Start Free",
    tone: "bg-white text-[#1A1A1A] border-[#E5E7EB]",
    buttonClass: "border border-[#1B6B3A] text-[#1B6B3A] hover:bg-[#E8F5E9]",
    features: ["1 user", "5 meetings per month", "Prayer conflict detection", "Basic notifications"],
    missing: ["Calendar sync", "WhatsApp alerts", "Ramadan mode"],
  },
  {
    name: "PRO",
    price: "$9.99",
    caption: "For serious professionals",
    button: "Start Pro Trial",
    popular: true,
    tone: "bg-[#1B6B3A] text-white border-[#1B6B3A] scale-[1.02]",
    buttonClass: "bg-[#C9A84C] text-[#0D1F17] hover:bg-[#d8b95a]",
    features: ["1 user", "Unlimited meetings", "Prayer conflict detection", "Smart rescheduling", "Google Calendar sync", "WhatsApp notifications", "Ramadan mode", "Priority support"],
    missing: [],
  },
  {
    name: "BUSINESS",
    price: "$29.99",
    caption: "For teams and organizations",
    button: "Contact Sales",
    tone: "bg-white text-[#1A1A1A] border-[#0D1F17]",
    buttonClass: "border border-[#0D1F17] text-[#0D1F17] hover:bg-slate-50",
    features: ["Up to 20 team members", "Everything in Pro", "Team calendar view", "Admin dashboard", "Custom prayer method", "API access", "Dedicated support"],
    missing: [],
  },
];

const faqs = [
  "Which prayer calculation method do you use?",
  "Does it work for all countries?",
  "Can I use it during Ramadan?",
  "How does team scheduling work?",
  "Is my data private and secure?",
];

function Logo({ dark = false }) {
  return (
    <Link className="flex items-center gap-3" to="/">
      <div className="grid h-10 w-10 place-items-center rounded-full bg-[#1B6B3A] text-lg font-extrabold text-white shadow-sm">
        C
      </div>
      <p className={`text-xl font-bold tracking-tight ${dark ? "text-white" : "text-[#1A1A1A]"}`}>PrayerSync</p>
    </Link>
  );
}

function DashboardMockup() {
  return (
    <div className="relative mx-auto max-w-2xl animate-fade-up">
      <div className="absolute -right-5 top-16 z-20 hidden max-w-[250px] rounded-2xl border border-amber-100 bg-white p-4 shadow-[0_18px_50px_rgba(0,0,0,0.16)] md:block">
        <div className="flex gap-2">
           <Icons.AlertTriangle className="w-5 h-5 text-yellow-500" />
           <p className="text-sm font-bold text-red-700">Meeting conflict with Asr prayer</p>
        </div>
        <p className="mt-2 text-sm text-slate-600">Suggested: <span className="font-bold text-[#1B6B3A]">4:30 PM instead ✓</span></p>
      </div>
      <div className="rounded-[28px] border border-white/20 bg-white/95 p-4 shadow-[0_30px_90px_rgba(0,0,0,0.35)] backdrop-blur">
        <div className="rounded-2xl bg-[#F8F9FA] p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-[#1B6B3A]">Wednesday</p>
              <h3 className="text-xl font-bold text-slate-950">Calendar Overview</h3>
            </div>
            <span className="rounded-full bg-[#E8F5E9] px-3 py-1 text-xs font-bold text-[#1B6B3A]">Live sync</span>
          </div>
          <div className="mt-8 grid grid-cols-7 gap-2 text-center text-xs font-semibold text-slate-500">
            {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
              <span key={`${day}-${index}`}>{day}</span>
            ))}
          </div>
          <div className="mt-2 grid grid-cols-7 gap-2">
            {Array.from({ length: 35 }).map((_, index) => (
              <div className="min-h-16 rounded-xl border border-slate-100 bg-white p-1.5" key={index}>
                <p className="text-xs text-slate-400">{index + 1}</p>
                <div className="mt-2 flex gap-1">
                  {index % 2 === 0 && <span className="h-2 w-2 rounded-full bg-[#1B6B3A]" />}
                  {index % 3 === 0 && <span className="h-2 w-2 rounded-full bg-blue-500" />}
                  {index === 17 && <span className="h-2 w-2 rounded-full bg-red-500" />}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-xl bg-[#E8F5E9] p-4">
              <p className="text-xs text-slate-500">Next Prayer</p>
              <p className="font-bold text-[#1B6B3A]">Asr 3:45 PM</p>
            </div>
            <div className="rounded-xl bg-blue-50 p-4">
              <p className="text-xs text-slate-500">Meetings</p>
              <p className="font-bold text-blue-700">4 today</p>
            </div>
            <div className="rounded-xl bg-amber-50 p-4">
              <p className="text-xs text-slate-500">Avoided</p>
              <p className="font-bold text-amber-700">12 conflicts</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);
  const [yearly, setYearly] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const handleScroll = () => setNavScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="bg-[#F8F9FA] text-[#1A1A1A]">
      <nav className={`sticky top-0 z-50 h-16 transition-all duration-200 ease-in-out bg-white/95 backdrop-blur-xl ${navScrolled ? "shadow-[0_1px_3px_rgba(0,0,0,0.1)]" : "border-b border-slate-100"}`}>
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-5">
          <Logo />
          <div className="hidden items-center gap-8 text-sm font-semibold text-[#4B5563] lg:flex">
            <a className="transition hover:text-[#1B6B3A]" href="#features">Features</a>
            <a className="transition hover:text-[#1B6B3A]" href="#pricing">Pricing</a>
            <a className="transition hover:text-[#1B6B3A]" href="#about">About</a>
            <a className="transition hover:text-[#1B6B3A]" href="#blog">Blog</a>
          </div>
          <div className="hidden items-center gap-4 lg:flex">
            <Link className="rounded-lg border border-[#1B6B3A] px-4 py-2 font-semibold text-[#1B6B3A] transition hover:bg-[#E8F5E9]" to="/login">Login</Link>
            <Link className="flex items-center gap-2 rounded-lg bg-[#1B6B3A] px-5 py-2.5 font-semibold text-white shadow-sm transition hover:scale-[1.02] hover:bg-[#14522c]" to="/register">
              Start Free <Icons.ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <button className="lg:hidden" onClick={() => setMenuOpen(!menuOpen)} type="button">
            {menuOpen ? <Icons.X className="w-6 h-6" /> : <Icons.Menu className="w-6 h-6" />}
          </button>
        </div>
        {menuOpen && (
          <div className="absolute top-16 left-0 w-full border-t border-slate-100 bg-white px-5 py-6 shadow-xl lg:hidden">
            <div className="grid gap-4 text-sm font-semibold text-[#4B5563]">
              <a onClick={() => setMenuOpen(false)} href="#features">Features</a>
              <a onClick={() => setMenuOpen(false)} href="#pricing">Pricing</a>
              <a onClick={() => setMenuOpen(false)} href="#about">About</a>
              <a onClick={() => setMenuOpen(false)} href="#blog">Blog</a>
              <hr className="border-slate-100" />
              <Link className="rounded-lg border border-[#1B6B3A] px-4 py-3 text-center text-[#1B6B3A]" to="/login">Login</Link>
              <Link className="rounded-lg bg-[#1B6B3A] px-4 py-3 text-center text-white" to="/register">Start Free →</Link>
            </div>
          </div>
        )}
      </nav>

      <section className="relative min-h-[90vh] overflow-hidden bg-white pt-20 pb-20 text-[#1A1A1A]">
        <div className="absolute inset-0 opacity-[0.05] [background-image:radial-gradient(#1B6B3A_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#1B6B3A]/30 bg-[#E8F5E9] px-4 py-2 text-sm font-bold text-[#1B6B3A]">
              <span>🌙</span> Trusted by 10,000+ Muslim Entrepreneurs
            </div>
            <h1 className="mt-8 font-jakarta text-[36px] font-extrabold leading-[1.1] tracking-tight md:text-[56px]">
              Never Miss A Prayer. <br /> Never Miss A Meeting.
            </h1>
            <p className="mt-6 max-w-[520px] text-lg leading-8 text-[#4B5563]">
              PrayerSync automatically detects prayer times and schedules your meetings perfectly around them. Built for Muslim professionals.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link className="flex items-center justify-center gap-2 rounded-lg bg-[#1B6B3A] px-7 py-4 font-bold text-white shadow-lg transition hover:scale-[1.02] hover:bg-[#14522c]" to="/register">
                Start For Free <Icons.ArrowRight className="w-5 h-5" />
              </Link>
              <a className="flex items-center justify-center gap-2 rounded-lg border border-[#1B6B3A] px-7 py-4 font-bold text-[#1B6B3A] transition hover:scale-[1.02] hover:bg-[#E8F5E9]" href="#demo">
                <Icons.Play className="w-5 h-5 fill-[#1B6B3A]" /> Watch Demo
              </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              <p className="flex items-center gap-1 text-sm text-[#4B5563] font-medium"><Icons.CheckCircle className="w-4 h-4 text-[#1B6B3A]" /> No credit card required</p>
              <p className="flex items-center gap-1 text-sm text-[#4B5563] font-medium"><Icons.CheckCircle className="w-4 h-4 text-[#1B6B3A]" /> Free forever plan</p>
              <p className="flex items-center gap-1 text-sm text-[#4B5563] font-medium"><Icons.CheckCircle className="w-4 h-4 text-[#1B6B3A]" /> Cancel anytime</p>
            </div>
          </div>
          <div id="demo">
            <DashboardMockup />
          </div>
        </div>
      </section>

      <section className="border-b border-slate-100 bg-white px-5 py-12">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[auto_1fr_auto] lg:items-center">
          <p className="font-semibold text-slate-500 whitespace-nowrap">Trusted by teams at:</p>
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 opacity-60 grayscale">
            {companies.map((company) => (
              <span key={company} className="text-xl font-bold text-slate-900">{company}</span>
            ))}
          </div>
          <div className="flex items-center gap-1 font-bold text-[#1B6B3A] whitespace-nowrap">
            {[1, 2, 3, 4, 5].map(s => <Icons.Star key={s} className="w-4 h-4 fill-[#C9A84C] text-[#C9A84C]" />)}
            <span className="ml-2">4.9/5 from 2,400+ reviews</span>
          </div>
        </div>
      </section>

      <section className="bg-[#F8F9FA] px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-bold uppercase tracking-widest text-[#1B6B3A]">How it works</p>
            <h2 className="mt-4 font-jakarta text-4xl font-extrabold">A respectful calendar in three simple steps</h2>
          </div>
          <div className="relative mt-20 grid gap-12 md:grid-cols-3">
            <div className="absolute left-[15%] right-[15%] top-10 hidden border-t-2 border-dashed border-[#1B6B3A]/20 md:block" />
            {steps.map((step) => (
              <article className="relative text-center" key={step.title}>
                <div className="relative mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#E8F5E9] ring-8 ring-[#F8F9FA]">
                  {step.icon}
                  <span className="absolute -right-1 -top-1 grid h-7 w-7 place-items-center rounded-full bg-[#C9A84C] text-sm font-extrabold text-[#0D1F17] shadow-sm">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-8 text-2xl font-bold">{step.title}</h3>
                <p className="mt-4 leading-7 text-[#4B5563] px-4">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="bg-white px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-bold uppercase tracking-widest text-[#1B6B3A]">Features</p>
            <h2 className="mt-4 font-jakarta text-4xl font-extrabold">Everything You Need To Balance Deen And Dunya</h2>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <article className="group rounded-2xl border border-[#E5E7EB] bg-white p-7 transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)]" key={feature.title}>
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#E8F5E9] transition group-hover:bg-[#1B6B3A]">
                  <div className="group-hover:text-white transition-colors">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="mt-8 text-2xl font-bold">{feature.title}</h3>
                <p className="mt-4 leading-7 text-[#4B5563]">{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F8F9FA] px-5 py-20" id="about">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-bold uppercase tracking-widest text-[#1B6B3A]">Testimonials</p>
            <h2 className="mt-4 font-jakarta text-4xl font-extrabold">Loved By Muslim Professionals Worldwide</h2>
          </div>
          <div className="mt-16 grid gap-8 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <article className="rounded-2xl bg-white p-8 shadow-sm border border-slate-100" key={testimonial.name}>
                <div className="flex gap-1 text-[#C9A84C]">
                  {[1, 2, 3, 4, 5].map(s => <Icons.Star key={s} className="w-4 h-4 fill-[#C9A84C]" />)}
                </div>
                <p className="mt-6 italic leading-8 text-[#4B5563]">"{testimonial.quote}"</p>
                <div className="mt-8 flex items-center gap-4 border-t border-slate-50 pt-6">
                  <div className="grid h-12 w-12 place-items-center rounded-full bg-[#1B6B3A] font-bold text-white uppercase">{testimonial.initials}</div>
                  <div>
                    <p className="font-bold text-[#1A1A1A]">{testimonial.name}</p>
                    <p className="text-sm text-[#9CA3AF]">{testimonial.role}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20" id="blog">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-bold uppercase tracking-widest text-[#1B6B3A]">Blog</p>
            <h2 className="mt-4 font-jakarta text-4xl font-extrabold">Practical guidance for prayer-aware work</h2>
            <p className="mt-6 leading-7 text-[#4B5563]">Explore scheduling habits, Ramadan planning, and business workflows built around salah.</p>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {["How to protect prayer time during client-heavy weeks", "A founder's guide to Ramadan meeting planning", "Why respectful scheduling improves team trust"].map((post) => (
              <article className="group rounded-2xl border border-slate-100 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg" key={post}>
                <p className="text-xs font-bold uppercase tracking-widest text-[#C9A84C]">PrayerSync Journal</p>
                <h3 className="mt-4 text-xl font-extrabold text-[#1A1A1A] leading-tight group-hover:text-[#1B6B3A] transition-colors">{post}</h3>
                <a className="mt-8 inline-flex items-center gap-2 font-bold text-[#1B6B3A]" href="#blog">
                  Read article <Icons.ArrowRight className="w-4 h-4" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="bg-white px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-bold uppercase tracking-widest text-[#1B6B3A]">Pricing</p>
            <h2 className="mt-4 font-jakarta text-4xl font-extrabold">Simple Honest Pricing</h2>
            <p className="mt-6 text-slate-600">Start free. Upgrade when ready.</p>
            <div className="mx-auto mt-10 inline-flex rounded-full bg-[#E8F5E9] p-1.5 ring-1 ring-[#1B6B3A]/10">
              <button className={`rounded-full px-8 py-2.5 text-sm font-bold transition-all ${!yearly ? "bg-white text-[#1B6B3A] shadow-md" : "text-[#4B5563] hover:text-[#1B6B3A]"}`} onClick={() => setYearly(false)} type="button">Monthly</button>
              <button className={`relative flex items-center gap-2 rounded-full px-8 py-2.5 text-sm font-bold transition-all ${yearly ? "bg-white text-[#1B6B3A] shadow-md" : "text-[#4B5563] hover:text-[#1B6B3A]"}`} onClick={() => setYearly(true)} type="button">
                Yearly
                <span className="rounded-full bg-[#1B6B3A] px-2 py-0.5 text-[10px] text-white">Save 20%</span>
              </button>
            </div>
          </div>
          <div className="mt-20 grid gap-8 lg:grid-cols-3 lg:items-center">
            {planCards.map((plan) => (
              <article className={`rounded-3xl border p-8 shadow-sm transition-all duration-300 ${plan.popular ? "bg-[#1B6B3A] text-white py-12 shadow-2xl scale-105 z-10" : "bg-white text-[#1A1A1A] border-[#E5E7EB]"}`} key={plan.name}>
                {plan.popular && <p className="mb-6 inline-block rounded-full bg-[#C9A84C] px-4 py-1.5 text-[10px] font-extrabold tracking-widest text-[#0D1F17]">MOST POPULAR</p>}
                <h3 className="text-2xl font-extrabold">{plan.name}</h3>
                <p className={`mt-2 ${plan.popular ? "text-emerald-100" : "text-slate-500"}`}>{plan.caption}</p>
                <div className="mt-8 flex items-end gap-1">
                  <span className="text-5xl font-extrabold">{plan.price}</span>
                  <span className={`pb-2 text-sm ${plan.popular ? "text-emerald-200" : "text-slate-500"}`}>/month</span>
                </div>
                <ul className="mt-10 space-y-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm">
                      <Icons.CheckCircle className={`w-5 h-5 ${plan.popular ? "text-[#C9A84C]" : "text-[#1B6B3A]"}`} />
                      {feature}
                    </li>
                  ))}
                  {plan.missing.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm opacity-40">
                      <Icons.X className="w-5 h-5" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link className={`mt-10 flex w-full items-center justify-center rounded-xl px-5 py-4 font-bold transition duration-200 ${plan.buttonClass} hover:scale-[1.02]`} to="/register">
                  {plan.button}
                </Link>
              </article>
            ))}
          </div>
          <div className="mt-16 flex flex-wrap justify-center gap-8 md:gap-16">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-500"><Icons.Shield className="w-5 h-5 text-[#1B6B3A]" /> Secure · Stripe</div>
            <div className="flex items-center gap-2 text-sm font-bold text-slate-500"><Icons.Bell className="w-5 h-5 text-[#1B6B3A]" /> Cancel anytime</div>
            <div className="flex items-center gap-2 text-sm font-bold text-slate-500"><Icons.Globe className="w-5 h-5 text-[#1B6B3A]" /> Global Availability</div>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 bg-[#F8F9FA]">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <p className="font-bold uppercase tracking-widest text-[#1B6B3A]">FAQ</p>
            <h2 className="mt-4 font-jakarta text-4xl font-extrabold">Frequently Asked Questions</h2>
          </div>
          <div className="mt-12 grid gap-4">
            {faqs.map((question, index) => (
              <button className="group rounded-2xl border border-slate-100 bg-white p-6 text-left transition-all hover:border-[#1B6B3A]/30" key={question} onClick={() => setOpenFaq(openFaq === index ? -1 : index)} type="button">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-bold text-slate-900 group-hover:text-[#1B6B3A] transition-colors">{question}</span>
                  <Icons.ChevronDown className={`w-5 h-5 text-[#1B6B3A] transition-transform ${openFaq === index ? "rotate-180" : ""}`} />
                </div>
                {openFaq === index && (
                  <p className="mt-4 leading-8 text-[#4B5563] animate-fade-down">
                    PrayerSync is designed to be flexible, privacy-conscious, and useful for Muslim professionals in many countries and work styles.
                  </p>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 bg-[#F8F9FA]">
        <div className="mx-auto max-w-7xl rounded-[32px] bg-[#1B6B3A] px-8 py-20 text-center text-white shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 [background-image:radial-gradient(#C9A84C_1.5px,transparent_1.5px)] [background-size:32px_32px]" />
          <div className="relative z-10">
            <h2 className="font-jakarta text-4xl font-extrabold md:text-5xl">Start Scheduling Around Your Prayers Today</h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-emerald-50">Join 10,000+ Muslim professionals who never miss a prayer.</p>
            <Link className="mt-10 inline-flex items-center gap-2 rounded-xl bg-[#C9A84C] px-10 py-5 text-lg font-extrabold text-[#0D1F17] transition hover:scale-[1.05] hover:bg-[#d8b95a] shadow-xl" to="/register">
              Get Started Free <Icons.ArrowRight className="w-6 h-6" />
            </Link>
            <p className="mt-6 text-sm font-medium text-emerald-100 flex items-center justify-center gap-2">
               <Icons.Zap className="w-4 h-4 fill-emerald-100" /> Setup takes less than 2 minutes
            </p>
          </div>
        </div>
      </section>

      <footer className="bg-[#0D1F17] px-5 py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1.5fr_repeat(4,1fr)]">
          <div className="max-w-xs">
            <Logo dark />
            <p className="mt-8 text-sm leading-8 text-emerald-100 opacity-70">Empowering Muslim professionals to balance their Deen and Dunya with smart, prayer-aware scheduling.</p>
          </div>
          {[
            ["Product", "Features", "Pricing", "Changelog", "Roadmap"],
            ["Company", "About", "Blog", "Careers", "Press"],
            ["Support", "Help Center", "Contact", "Privacy", "Terms"],
            ["Community", "Twitter", "LinkedIn", "Instagram", "WhatsApp"],
          ].map(([title, ...links]) => (
            <div key={title}>
              <h3 className="font-bold text-[#C9A84C] tracking-widest uppercase text-xs">{title}</h3>
              <div className="mt-8 grid gap-4 text-sm text-emerald-100 opacity-60">
                {links.map((link) => <a className="hover:text-white transition-colors" href={`#${link.toLowerCase().replaceAll(" ", "-")}`} key={link}>{link}</a>)}
              </div>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-20 flex max-w-7xl flex-col gap-6 border-t border-white/5 pt-10 text-sm text-emerald-100 opacity-50 md:flex-row md:items-center md:justify-between">
          <p>Made with ❤️ for the Muslim Ummah worldwide</p>
          <div className="flex gap-8">
            <p>© 2026 PrayerSync. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default LandingPage;
