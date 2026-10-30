import React, { useState, useEffect, useMemo } from 'react';
import { 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  MapPin, 
  Building2, 
  Sparkles, 
  Share2, 
  Download, 
  Plus, 
  Search, 
  Filter, 
  Check, 
  X, 
  CalendarCheck2, 
  ExternalLink, 
  Tag, 
  Globe, 
  AlertCircle, 
  Bell, 
  Flame, 
  Flag,
  Award,
  Users,
  Compass,
  ArrowRight,
  Edit3,
  CalendarDays,
  Image as ImageIcon,
  CheckCircle2,
  Bookmark,
  Sun,
  Layers,
  ChevronDown
} from 'lucide-react';
import { CalendarEvent, INITIAL_CALENDAR_EVENTS, CALENDAR_CATEGORIES } from '../data/calendarEvents';
import { 
  getBikramSambatDate, 
  getNepaliMonthHeaderForGregorian, 
  toNepaliDigits, 
  getAnnualEventsForYear,
  NEPALI_DAYS_OF_WEEK,
  NEPALI_MONTHS
} from '../utils/nepaliCalendar';
import { getNepalTime } from '../utils/nepalTime';

interface CalendarPageProps {
  onNavigateHome?: () => void;
  onSelectBusiness?: (id: string) => void;
  onSelectCategory?: (categoryId: string) => void;
}

export const CalendarPage: React.FC<CalendarPageProps> = ({ 
  onNavigateHome, 
  onSelectBusiness,
  onSelectCategory
}) => {
  // Current view date (default April 2026 / Baisakh 2083)
  const [currentDate, setCurrentDate] = useState<Date>(() => new Date(2026, 3, 1)); // April 2026
  const [selectedDateStr, setSelectedDateStr] = useState<string>('2026-04-14'); // Default Nepali New Year
  const [viewMode, setViewMode] = useState<'month' | 'agenda' | 'holidays'>('month');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedProvince, setSelectedProvince] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Events state: initialized from localStorage or initial events
  const [events, setEvents] = useState<CalendarEvent[]>(() => {
    try {
      const saved = localStorage.getItem('clickslibrary_calendar_events');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fallback
    }
    return INITIAL_CALENDAR_EVENTS;
  });

  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [eventToEdit, setEventToEdit] = useState<CalendarEvent | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // New Event Form State
  const [newEvent, setNewEvent] = useState({
    title: '',
    nepaliTitle: '',
    category: 'expo' as CalendarEvent['category'],
    type: 'Business Expo',
    date: '2026-04-14',
    time: '10:00 AM - 05:00 PM',
    location: '',
    city: 'Kathmandu',
    province: 'Bagmati Province',
    organizer: '',
    description: '',
    ticketInfo: 'Free Entry',
    addDetailsLater: true, // Quick event creation toggle
  });
  const [isSubmittingEvent, setIsSubmittingEvent] = useState(false);

  // Sync events to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('clickslibrary_calendar_events', JSON.stringify(events));
    } catch {
      // ignore
    }
  }, [events]);

  // Fetch events from real-time API
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch('/api/events');
        if (res.ok) {
          const data = await res.json();
          if (data.success && Array.isArray(data.events) && data.events.length > 0) {
            setEvents(prev => {
              const map = new Map<string, CalendarEvent>();
              INITIAL_CALENDAR_EVENTS.forEach(e => map.set(e.id, e));
              prev.forEach(e => map.set(e.id, e));
              data.events.forEach((e: CalendarEvent) => map.set(e.id, e));
              return Array.from(map.values());
            });
          }
        }
      } catch (e) {
        // Fallback to local
      }
    };
    fetchEvents();
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Month & Year navigation
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth + 1, 1));
  };

  const goToPreviousYear = () => {
    setCurrentDate(new Date(currentYear - 1, currentMonth, 1));
  };

  const goToNextYear = () => {
    setCurrentDate(new Date(currentYear + 1, currentMonth, 1));
  };

  const handleYearChange = (year: number) => {
    setCurrentDate(new Date(year, currentMonth, 1));
  };

  const handleMonthChange = (month: number) => {
    setCurrentDate(new Date(currentYear, month, 1));
  };

  const goToToday = () => {
    const today = new Date();
    // Anchor to today's date
    setCurrentDate(new Date(today.getFullYear(), today.getMonth(), 1));
    const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`);
    setSelectedDateStr(`${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`);
  };

  // Dynamic Annual recurring events for current selected year
  const projectedEventsForYear = useMemo(() => {
    const annuals = getAnnualEventsForYear(currentYear);
    return annuals;
  }, [currentYear]);

  // Combined events: user created + base + dynamically projected for the selected year
  const allEventsForView = useMemo(() => {
    const map = new Map<string, CalendarEvent>();
    // 1. Initial base events
    INITIAL_CALENDAR_EVENTS.forEach(e => map.set(e.id, e));
    // 2. Projected repeating annual events for current year
    projectedEventsForYear.forEach(e => map.set(e.id, e));
    // 3. User saved/edited events (override if same id)
    events.forEach(e => map.set(e.id, e));
    return Array.from(map.values());
  }, [events, projectedEventsForYear]);

  // Filtered Events
  const filteredEvents = useMemo(() => {
    return allEventsForView.filter(evt => {
      // Category filter
      if (selectedCategory !== 'all' && evt.category !== selectedCategory) {
        return false;
      }
      // Holidays only view
      if (viewMode === 'holidays' && !evt.isOfficialHoliday) {
        return false;
      }
      // Province filter
      if (selectedProvince !== 'all' && evt.province !== selectedProvince && evt.province !== 'All Provinces') {
        return false;
      }
      // Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = evt.title.toLowerCase().includes(q);
        const matchNepali = evt.nepaliTitle?.toLowerCase().includes(q);
        const matchOrg = evt.organizer.toLowerCase().includes(q);
        const matchLoc = evt.location.toLowerCase().includes(q);
        const matchDesc = evt.description.toLowerCase().includes(q);
        if (!matchTitle && !matchNepali && !matchOrg && !matchLoc && !matchDesc) {
          return false;
        }
      }
      return true;
    });
  }, [allEventsForView, selectedCategory, viewMode, selectedProvince, searchQuery]);

  // Days in month calculation
  const daysInMonth = useMemo(() => {
    return new Date(currentYear, currentMonth + 1, 0).getDate();
  }, [currentYear, currentMonth]);

  const firstDayOfWeek = useMemo(() => {
    // 0 = Sunday, 1 = Monday, ...
    return new Date(currentYear, currentMonth, 1).getDay();
  }, [currentYear, currentMonth]);

  const monthName = currentDate.toLocaleString('default', { month: 'long' });

  // Dual Header Bikram Sambat Information
  const dualHeaderInfo = useMemo(() => {
    return getNepaliMonthHeaderForGregorian(currentYear, currentMonth);
  }, [currentYear, currentMonth]);

  // Events grouped by date string (YYYY-MM-DD)
  const eventsByDate = useMemo(() => {
    const map: Record<string, CalendarEvent[]> = {};
    filteredEvents.forEach(evt => {
      if (!map[evt.date]) map[evt.date] = [];
      map[evt.date].push(evt);
    });
    return map;
  }, [filteredEvents]);

  // Selected date events
  const selectedDateEvents = useMemo(() => {
    return eventsByDate[selectedDateStr] || [];
  }, [eventsByDate, selectedDateStr]);

  // Selected Date Nepali Info
  const selectedDateNepaliInfo = useMemo(() => {
    const [y, m, d] = selectedDateStr.split('-').map(Number);
    if (!y || !m || !d) return null;
    return getBikramSambatDate(y, m - 1, d);
  }, [selectedDateStr]);

  // Quick or Complete Event Creation
  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEvent.title.trim()) {
      showToast('Please provide an event title');
      return;
    }
    setIsSubmittingEvent(true);
    try {
      const [y, m, d] = newEvent.date.split('-').map(Number);
      const bsInfo = getBikramSambatDate(y, m - 1, d);

      const hasDetails = !newEvent.addDetailsLater && newEvent.description.trim().length > 0;

      const payload: CalendarEvent = {
        id: `evt-user-${Date.now()}`,
        title: newEvent.title.trim(),
        nepaliTitle: newEvent.nepaliTitle.trim() || undefined,
        category: newEvent.category,
        type: newEvent.type,
        date: newEvent.date,
        time: newEvent.time,
        location: newEvent.location.trim() || (hasDetails ? 'Kathmandu, Nepal' : 'Venue to be confirmed'),
        city: newEvent.city,
        province: newEvent.province,
        organizer: newEvent.organizer.trim() || 'Community Organizer',
        description: newEvent.description.trim() || 'Details to be added by the organizer soon. Stay tuned for full program schedule.',
        ticketInfo: newEvent.ticketInfo,
        badgeColor: newEvent.category === 'holiday' ? 'emerald' : newEvent.category === 'expo' ? 'blue' : 'indigo',
        bsDate: `${bsInfo.bsYear} ${bsInfo.bsMonthName} ${bsInfo.bsDay < 10 ? '0' + bsInfo.bsDay : bsInfo.bsDay}`,
        featured: false,
      };

      // Call API
      try {
        const res = await fetch('/api/events', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (res.ok) {
          const data = await res.json();
          setEvents(prev => [data.event || payload, ...prev]);
        } else {
          setEvents(prev => [payload, ...prev]);
        }
      } catch {
        setEvents(prev => [payload, ...prev]);
      }

      setIsSubmitModalOpen(false);
      showToast(newEvent.addDetailsLater 
        ? 'Quick event added! You can complete full details anytime by editing it.' 
        : 'Event published to Clicks Library Nepal Calendar!'
      );
      
      setNewEvent({
        title: '',
        nepaliTitle: '',
        category: 'expo',
        type: 'Business Expo',
        date: selectedDateStr,
        time: '10:00 AM - 05:00 PM',
        location: '',
        city: 'Kathmandu',
        province: 'Bagmati Province',
        organizer: '',
        description: '',
        ticketInfo: 'Free Entry',
        addDetailsLater: true,
      });
    } catch {
      showToast('Event created!');
      setIsSubmitModalOpen(false);
    } finally {
      setIsSubmittingEvent(false);
    }
  };

  // Open Edit Details Modal
  const handleOpenEditModal = (evt: CalendarEvent) => {
    setEventToEdit({ ...evt });
    setIsEditModalOpen(true);
  };

  // Save Updated Event Details
  const handleSaveEventDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventToEdit) return;

    try {
      // Recalculate BS date if date changed
      const [y, m, d] = eventToEdit.date.split('-').map(Number);
      const bsInfo = getBikramSambatDate(y, m - 1, d);
      
      const updatedPayload: CalendarEvent = {
        ...eventToEdit,
        bsDate: `${bsInfo.bsYear} ${bsInfo.bsMonthName} ${bsInfo.bsDay < 10 ? '0' + bsInfo.bsDay : bsInfo.bsDay}`,
      };

      // Call PUT /api/events/:id
      try {
        await fetch(`/api/events/${updatedPayload.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(updatedPayload),
        });
      } catch {
        // local update
      }

      setEvents(prev => {
        const idx = prev.findIndex(item => item.id === updatedPayload.id);
        if (idx !== -1) {
          const copy = [...prev];
          copy[idx] = updatedPayload;
          return copy;
        }
        return [updatedPayload, ...prev];
      });

      setSelectedEvent(updatedPayload);
      setIsEditModalOpen(false);
      showToast('Event details updated and published successfully!');
    } catch {
      showToast('Error saving event details.');
    }
  };

  // Google Calendar Link generator
  const getGoogleCalendarUrl = (evt: CalendarEvent) => {
    const title = encodeURIComponent(evt.title);
    const details = encodeURIComponent(`${evt.description}\n\nOrganizer: ${evt.organizer}\nTicket: ${evt.ticketInfo || 'N/A'}\nBikram Sambat: ${evt.bsDate || 'N/A'}\nvia Clicks Library Nepal`);
    const location = encodeURIComponent(evt.location);
    const dateFormatted = evt.date.replace(/-/g, '');
    const dates = `${dateFormatted}/${dateFormatted}`;
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}&dates=${dates}`;
  };

  // Export .ics format
  const handleDownloadIcs = (evt: CalendarEvent) => {
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Clicks Library Nepal//Dual BS AD Business Calendar//EN
BEGIN:VEVENT
UID:${evt.id}@clickslibrary.np
DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z
DTSTART;VALUE=DATE:${evt.date.replace(/-/g, '')}
SUMMARY:${evt.title}
DESCRIPTION:${evt.description.replace(/\n/g, '\\n')}
LOCATION:${evt.location}
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', `${evt.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('iCalendar (.ics) downloaded for Apple/Outlook/Google!');
  };

  // Year options for fast switcher (2024 to 2032)
  const availableYears = [2024, 2025, 2026, 2027, 2028, 2029, 2030, 2031, 2032];

  return (
    <div className="min-h-screen bg-slate-950/40 text-slate-100 pb-20 selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-blue-600 text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 border border-blue-400 animate-in slide-in-from-bottom-5">
          <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" />
          <span className="text-xs sm:text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Hero Header matching site theme with Dual Date & Live Clock */}
      <div className="relative overflow-hidden bg-slate-950/60 backdrop-blur-md border-b border-slate-800/80">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(30,96,242,0.18),transparent_50%)] pointer-events-none" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-semibold mb-3">
                <CalendarDays className="w-3.5 h-3.5" />
                <span>नेपाली पात्रो तथा व्यापारिक क्यालेन्डर • Bikram Sambat & Gregorian Dual Calendar</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white font-['Outfit'] tracking-tight">
                Nepal Business & Events Calendar
              </h1>
              <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
                Dual date tracking in both <strong className="text-blue-400 font-semibold">B.S. (Bikram Sambat)</strong> and <strong className="text-white font-semibold">A.D. (Gregorian)</strong>. Automatically updates with each year for public holidays, startup summits, ICT trade fairs, and national celebrations.
              </p>
            </div>

            {/* Quick Live Bar & Add Event CTA */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="bg-slate-800/80 backdrop-blur-md border border-slate-700/60 rounded-2xl px-4 py-2.5 flex items-center gap-3 shadow-lg">
                <Clock className="w-4 h-4 text-emerald-400 animate-pulse" />
                <div>
                  <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Nepal Standard Time</div>
                  <div className="text-xs sm:text-sm font-bold text-white font-mono">{getNepalTime().formattedTime}</div>
                </div>
              </div>

              {/* Add Event Button */}
              <button
                onClick={() => {
                  setNewEvent(prev => ({ ...prev, date: selectedDateStr }));
                  setIsSubmitModalOpen(true);
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-brand-orange to-brand-orange-hover hover:from-brand-orange-hover hover:to-brand-orange text-white font-bold text-xs sm:text-sm transition-all shadow-lg shadow-brand-orange/30 cursor-pointer active:scale-95"
              >
                <Plus className="w-4 h-4" />
                <span>Add Event</span>
              </button>
            </div>
          </div>

          {/* Dual Calendar Redesigned Control Bar */}
          <div className="mt-8 bg-slate-800/60 backdrop-blur-md border border-slate-700/70 rounded-3xl p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-4 shadow-xl">
            {/* Year & Month Steppers with Dual Labels */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full md:w-auto justify-between md:justify-start">
              {/* Prev Month */}
              <button
                onClick={goToPreviousMonth}
                title="Previous Month"
                className="p-2 sm:p-2.5 rounded-xl bg-slate-700/60 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Month & Year Display with interactive Year dropdown */}
              <div className="text-center px-2 sm:px-4">
                <div className="flex items-center justify-center gap-2">
                  <span className="text-lg sm:text-xl font-extrabold text-white font-['Outfit']">
                    {monthName}
                  </span>
                  
                  {/* Year selector dropdown that updates automatically */}
                  <div className="relative inline-block">
                    <select
                      value={currentYear}
                      onChange={(e) => handleYearChange(parseInt(e.target.value, 10))}
                      className="appearance-none bg-brand-teal/20 hover:bg-brand-teal/30 border border-brand-teal/40 text-brand-teal-light font-extrabold text-base sm:text-lg px-2.5 py-1 pr-6 rounded-xl cursor-pointer focus:outline-hidden"
                    >
                      {availableYears.map(yr => (
                        <option key={yr} value={yr} className="bg-slate-900 text-white font-normal">
                          {yr} A.D. ({yr + 57} B.S.)
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-brand-teal-light absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                {/* Bikram Sambat Header Dual Label */}
                <div className="text-xs sm:text-sm font-semibold text-emerald-400 mt-0.5 flex items-center justify-center gap-1.5">
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span>{dualHeaderInfo.primaryNepali}</span>
                  <span className="text-slate-400 text-xs hidden sm:inline">({dualHeaderInfo.secondaryEnglish})</span>
                </div>
              </div>

              {/* Next Month */}
              <button
                onClick={goToNextMonth}
                title="Next Month"
                className="p-2 sm:p-2.5 rounded-xl bg-slate-700/60 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Today Button */}
              <button
                onClick={goToToday}
                className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-700 hover:bg-slate-600 text-slate-200 transition-colors cursor-pointer"
              >
                Current Today
              </button>
            </div>

            {/* View Mode Switcher */}
            <div className="flex items-center gap-1 bg-slate-900/80 p-1.5 rounded-2xl border border-slate-700 w-full sm:w-auto justify-center">
              <button
                onClick={() => setViewMode('month')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  viewMode === 'month' 
                    ? 'bg-brand-orange text-white shadow-md' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Dual Month Grid
              </button>
              <button
                onClick={() => setViewMode('agenda')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  viewMode === 'agenda' 
                    ? 'bg-brand-teal text-white shadow-md' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Events List ({filteredEvents.length})
              </button>
              <button
                onClick={() => setViewMode('holidays')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  viewMode === 'holidays' 
                    ? 'bg-emerald-600 text-white shadow-md' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Public Holidays Only
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Search & Filter Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search holidays, expos, meetings..."
              className="w-full bg-slate-800 border border-slate-700 rounded-2xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-hidden focus:border-blue-500"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-blue-600 text-white font-bold'
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
              }`}
            >
              All Types
            </button>
            {CALENDAR_CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-blue-600 text-white font-bold'
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* VIEW 1: DUAL MONTH GRID */}
        {viewMode === 'month' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Calendar Grid (8 cols on lg) */}
            <div className="lg:col-span-8 bg-slate-800/70 border border-slate-700/80 rounded-3xl p-4 sm:p-6 shadow-xl">
              {/* Day of Week Headers */}
              <div className="grid grid-cols-7 gap-1 sm:gap-2 text-center pb-3 border-b border-slate-700/60 mb-2">
                {NEPALI_DAYS_OF_WEEK.map((d) => (
                  <div key={d.name} className={`py-1 ${d.index === 6 ? 'text-red-400' : 'text-slate-400'}`}>
                    <div className="text-[10px] sm:text-xs font-bold uppercase tracking-wider">{d.short}</div>
                    <div className="text-[10px] text-slate-500 hidden sm:block">{d.nepali}</div>
                  </div>
                ))}
              </div>

              {/* Month Grid Cells */}
              <div className="grid grid-cols-7 gap-1 sm:gap-2">
                {/* Empty cells before month starts */}
                {Array.from({ length: firstDayOfWeek }).map((_, i) => (
                  <div key={`empty-${i}`} className="min-h-[70px] sm:min-h-[92px] rounded-2xl bg-slate-800/30 border border-slate-800/40 opacity-30" />
                ))}

                {/* Day cells with dual dates */}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const dayNum = i + 1;
                  const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`);
                  const dateStr = `${currentYear}-${pad(currentMonth + 1)}-${pad(dayNum)}`;
                  
                  // Compute Bikram Sambat date for this specific cell
                  const bsInfo = getBikramSambatDate(currentYear, currentMonth, dayNum);
                  const isSelected = selectedDateStr === dateStr;
                  const dayEvents = eventsByDate[dateStr] || [];
                  const hasHoliday = dayEvents.some(e => e.isOfficialHoliday);
                  const isSaturday = bsInfo.isSaturday;

                  return (
                    <div
                      key={dateStr}
                      onClick={() => setSelectedDateStr(dateStr)}
                      className={`min-h-[72px] sm:min-h-[96px] rounded-2xl p-1.5 sm:p-2.5 transition-all flex flex-col justify-between cursor-pointer border relative group ${
                        isSelected 
                          ? 'bg-blue-900/40 border-blue-500 shadow-md ring-2 ring-blue-500/30' 
                          : 'bg-slate-800/60 border-slate-700/50 hover:bg-slate-700/50 hover:border-slate-600'
                      }`}
                    >
                      {/* Cell Header: Gregorian Day & Bikram Sambat Day */}
                      <div className="flex items-start justify-between">
                        {/* Gregorian Day (A.D.) */}
                        <span className={`text-xs sm:text-sm font-bold ${
                          isSaturday ? 'text-red-400' : 'text-slate-100'
                        }`}>
                          {dayNum}
                        </span>

                        {/* Bikram Sambat Day (B.S.) in Devanagari numerals */}
                        <div className="text-right">
                          <span className={`text-[10px] sm:text-xs font-semibold px-1 py-0.5 rounded-md ${
                            hasHoliday 
                              ? 'bg-red-500/20 text-red-300 font-bold border border-red-500/30' 
                              : 'text-emerald-400 bg-emerald-500/10'
                          }`}>
                            {bsInfo.bsDayNepali}
                          </span>
                          <span className="text-[9px] text-slate-400 block -mt-0.5 font-sans">
                            {bsInfo.bsMonthNepali.slice(0, 3)}
                          </span>
                        </div>
                      </div>

                      {/* Event indicators */}
                      <div className="space-y-1 mt-1">
                        {dayEvents.slice(0, 2).map((evt) => (
                          <div
                            key={evt.id}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedEvent(evt);
                            }}
                            className={`text-[9px] sm:text-[10px] font-semibold truncate px-1.5 py-0.5 rounded-md transition-colors ${
                              evt.isOfficialHoliday
                                ? 'bg-red-500/20 text-red-300 border border-red-500/30'
                                : evt.category === 'expo'
                                ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                                : 'bg-slate-700 text-slate-200'
                            }`}
                            title={evt.title}
                          >
                            {evt.title}
                          </div>
                        ))}
                        {dayEvents.length > 2 && (
                          <div className="text-[9px] text-slate-400 font-bold px-1">
                            +{dayEvents.length - 2} more
                          </div>
                        )}
                      </div>

                      {/* Quick Add Button on Hover */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedDateStr(dateStr);
                          setNewEvent(prev => ({ ...prev, date: dateStr }));
                          setIsSubmitModalOpen(true);
                        }}
                        title="Add event on this date"
                        className="opacity-0 group-hover:opacity-100 absolute bottom-1 right-1 p-1 rounded-md bg-blue-600 text-white hover:bg-blue-500 transition-opacity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Legend Strip */}
              <div className="mt-6 pt-4 border-t border-slate-700/60 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                    <span>Saturday / Public Holiday</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    <span>B.S. Bikram Sambat Date</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-400" />
                    <span>Business Expos & Trade Fairs</span>
                  </div>
                </div>

                <div className="text-[11px] text-slate-500">
                  Season: <strong className="text-slate-300">{dualHeaderInfo.season}</strong>
                </div>
              </div>
            </div>

            {/* Selected Date Detail Drawer (4 cols on lg) */}
            <div className="lg:col-span-4 space-y-6">
              {/* Selected Day Header Card */}
              <div className="bg-slate-800/80 border border-slate-700 rounded-3xl p-5 shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-700/60 pb-4">
                  <div>
                    <div className="text-xs uppercase font-bold text-blue-400 tracking-wider">
                      Selected Day Details
                    </div>
                    <div className="text-xl font-extrabold text-white mt-1">
                      {selectedDateNepaliInfo ? (
                        <>
                          {selectedDateNepaliInfo.dayName}, {selectedDateNepaliInfo.adDay} {currentDate.toLocaleString('default', { month: 'short' })} {currentYear}
                        </>
                      ) : (
                        selectedDateStr
                      )}
                    </div>
                    {selectedDateNepaliInfo && (
                      <div className="text-sm font-bold text-emerald-400 mt-0.5">
                        {selectedDateNepaliInfo.bsDayNepali} {selectedDateNepaliInfo.bsMonthNepali} {toNepaliDigits(selectedDateNepaliInfo.bsYear)} B.S. ({selectedDateNepaliInfo.bsMonthName})
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => {
                      setNewEvent(prev => ({ ...prev, date: selectedDateStr }));
                      setIsSubmitModalOpen(true);
                    }}
                    className="p-2.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white transition-colors cursor-pointer shadow-md"
                    title="Add Event for this day"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Events list for selected date */}
                <div className="mt-4 space-y-3">
                  {selectedDateEvents.length > 0 ? (
                    selectedDateEvents.map((evt) => {
                      const isQuickDraft = evt.description?.includes('Details to be added') || evt.location === 'Venue to be confirmed';
                      return (
                        <div
                          key={evt.id}
                          onClick={() => setSelectedEvent(evt)}
                          className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-700 hover:border-blue-500/60 transition-all cursor-pointer group"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                              evt.isOfficialHoliday 
                                ? 'bg-red-500/20 text-red-300 border border-red-500/30' 
                                : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                            }`}>
                              {evt.type}
                            </span>
                            {isQuickDraft && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                                ⚡ Details Pending
                              </span>
                            )}
                          </div>

                          <h4 className="text-sm font-bold text-white mt-2 group-hover:text-blue-300 transition-colors">
                            {evt.title}
                          </h4>
                          {evt.nepaliTitle && (
                            <p className="text-xs text-slate-400 font-sans mt-0.5">
                              {evt.nepaliTitle}
                            </p>
                          )}

                          <div className="mt-2.5 flex items-center justify-between text-xs text-slate-400">
                            <div className="flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5 text-slate-500" />
                              <span>{evt.time}</span>
                            </div>
                            <span className="text-blue-400 group-hover:underline text-[11px] font-semibold">
                              View details →
                            </span>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="text-center py-8 text-slate-500 space-y-2">
                      <CalendarDays className="w-8 h-8 text-slate-600 mx-auto" />
                      <p className="text-xs">No events scheduled for this day.</p>
                      <button
                        onClick={() => {
                          setNewEvent(prev => ({ ...prev, date: selectedDateStr }));
                          setIsSubmitModalOpen(true);
                        }}
                        className="px-3 py-1.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-xs text-white font-semibold cursor-pointer"
                      >
                        + Add event for this date
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Upcoming Highlights Widget */}
              <div className="bg-slate-800/80 border border-slate-700 rounded-3xl p-5 shadow-xl space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Featured Month Highlights
                  </h3>
                  <Flame className="w-4 h-4 text-amber-400" />
                </div>

                <div className="space-y-2.5">
                  {filteredEvents.filter(e => e.featured).slice(0, 3).map((evt) => (
                    <div
                      key={evt.id}
                      onClick={() => {
                        setSelectedDateStr(evt.date);
                        setSelectedEvent(evt);
                      }}
                      className="p-3 rounded-2xl bg-slate-900/50 hover:bg-slate-700/50 border border-slate-800 transition-colors cursor-pointer"
                    >
                      <div className="text-[10px] font-bold text-emerald-400">
                        {evt.bsDate || evt.date}
                      </div>
                      <div className="text-xs font-bold text-white mt-0.5 line-clamp-1">
                        {evt.title}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-500" />
                        <span className="truncate">{evt.location}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2 & 3: AGENDA & HOLIDAYS LIST */}
        {(viewMode === 'agenda' || viewMode === 'holidays') && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
              <span>Showing {filteredEvents.length} events for year {currentYear} ({currentYear + 57} B.S.)</span>
              <button
                onClick={() => {
                  setNewEvent(prev => ({ ...prev, date: selectedDateStr }));
                  setIsSubmitModalOpen(true);
                }}
                className="text-blue-400 hover:underline font-semibold flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add New Event
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map((evt) => {
                const isQuickDraft = evt.description?.includes('Details to be added') || evt.location === 'Venue to be confirmed';
                return (
                  <div
                    key={evt.id}
                    onClick={() => setSelectedEvent(evt)}
                    className="bg-slate-800/80 border border-slate-700 hover:border-blue-500/80 rounded-3xl p-5 shadow-xl transition-all cursor-pointer flex flex-col justify-between group"
                  >
                    <div>
                      {/* Top Badges */}
                      <div className="flex items-center justify-between gap-2">
                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                          evt.isOfficialHoliday 
                            ? 'bg-red-500/20 text-red-300 border border-red-500/30' 
                            : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                        }`}>
                          {evt.type}
                        </span>

                        <div className="text-right">
                          <span className="text-xs font-bold text-white block">{evt.date}</span>
                          <span className="text-[10px] text-emerald-400 font-semibold">{evt.bsDate || 'B.S. Patro'}</span>
                        </div>
                      </div>

                      {/* Title & Nepali Title */}
                      <h3 className="text-base font-extrabold text-white mt-3 group-hover:text-blue-300 transition-colors">
                        {evt.title}
                      </h3>
                      {evt.nepaliTitle && (
                        <p className="text-xs text-slate-400 font-sans mt-0.5">
                          {evt.nepaliTitle}
                        </p>
                      )}

                      {/* Excerpt */}
                      <p className="text-xs text-slate-300 mt-2 line-clamp-2 leading-relaxed">
                        {evt.description}
                      </p>

                      {isQuickDraft && (
                        <div className="mt-3 p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-between">
                          <span className="text-[10px] text-amber-300 font-semibold">
                            ⚡ Details pending
                          </span>
                          <span className="text-[10px] text-blue-400 font-bold hover:underline">
                            Complete details →
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Footer Info */}
                    <div className="mt-4 pt-3 border-t border-slate-700/60 flex items-center justify-between text-xs text-slate-400">
                      <div className="flex items-center gap-1.5 truncate max-w-[180px]">
                        <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                        <span className="truncate">{evt.city || evt.location}</span>
                      </div>
                      <span className="text-blue-400 font-semibold text-xs group-hover:translate-x-1 transition-transform">
                        Details →
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* EVENT DETAIL MODAL (with "Edit / Include Details Later" Feature) */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative my-8 animate-in zoom-in-95">
            <button
              onClick={() => setSelectedEvent(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Top Tag & Dates */}
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                selectedEvent.isOfficialHoliday 
                  ? 'bg-red-500/20 text-red-300 border border-red-500/30' 
                  : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
              }`}>
                {selectedEvent.type}
              </span>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                {selectedEvent.bsDate || 'Bikram Sambat'}
              </span>
              <span className="text-xs text-slate-400">
                A.D. {selectedEvent.date}
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-extrabold text-white font-['Outfit']">
              {selectedEvent.title}
            </h2>
            {selectedEvent.nepaliTitle && (
              <p className="text-sm text-slate-400 font-sans mt-1">
                {selectedEvent.nepaliTitle}
              </p>
            )}

            {/* Pending Details Notice if user opted to add details later */}
            {(selectedEvent.description?.includes('Details to be added') || selectedEvent.location === 'Venue to be confirmed') && (
              <div className="mt-4 p-3 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div className="flex-1">
                  <div className="text-xs font-bold text-amber-300">Quick Event Created • Details Pending</div>
                  <div className="text-[11px] text-amber-200/80 mt-0.5">
                    Venue, description, and ticketing info can be completed at any time using the Edit button below.
                  </div>
                </div>
              </div>
            )}

            {/* Event Specs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-5 text-xs text-slate-300 bg-slate-800/60 p-4 rounded-2xl border border-slate-700/60">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-400 shrink-0" />
                <span><strong>Time:</strong> {selectedEvent.time}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="truncate"><strong>Location:</strong> {selectedEvent.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-purple-400 shrink-0" />
                <span className="truncate"><strong>Organizer:</strong> {selectedEvent.organizer}</span>
              </div>
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4 text-amber-400 shrink-0" />
                <span><strong>Tickets:</strong> {selectedEvent.ticketInfo || 'General Entry'}</span>
              </div>
            </div>

            {/* Description Body */}
            <div className="text-xs sm:text-sm text-slate-300 leading-relaxed max-h-48 overflow-y-auto pr-2 space-y-2">
              <p>{selectedEvent.description}</p>
            </div>

            {/* Actions Bar */}
            <div className="mt-6 pt-5 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
              {/* Edit Details Later Button */}
              <button
                onClick={() => {
                  setSelectedEvent(null);
                  handleOpenEditModal(selectedEvent);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-semibold text-xs border border-slate-700 transition-colors cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5 text-blue-400" />
                <span>Edit / Include Details Later</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleDownloadIcs(selectedEvent)}
                  className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
                  title="Download .ics Calendar File"
                >
                  <Download className="w-4 h-4" />
                </button>
                <a
                  href={getGoogleCalendarUrl(selectedEvent)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-colors shadow-md"
                >
                  <CalendarCheck2 className="w-3.5 h-3.5" />
                  <span>Add to Google Calendar</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ADD EVENT MODAL (Supports Quick Add with Option to Include Details Later) */}
      {isSubmitModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative my-8 animate-in zoom-in-95">
            <button
              onClick={() => setIsSubmitModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <span className="p-2 rounded-xl bg-blue-600/20 text-blue-400">
                <CalendarIcon className="w-5 h-5" />
              </span>
              <div>
                <h2 className="text-xl font-extrabold text-white font-['Outfit']">
                  Add Event to Calendar
                </h2>
                <p className="text-xs text-slate-400">
                  Publish Nepal business meetings, trade expos, festivals or startup events.
                </p>
              </div>
            </div>

            <form onSubmit={handleCreateEvent} className="mt-5 space-y-4">
              {/* Event Title */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Event Title (English) *
                </label>
                <input
                  type="text"
                  required
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                  placeholder="e.g. Kathmandu Tech Expo & Investor Meetup"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-hidden focus:border-blue-500"
                />
              </div>

              {/* Nepali Title */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Nepali Title (Optional)
                </label>
                <input
                  type="text"
                  value={newEvent.nepaliTitle}
                  onChange={(e) => setNewEvent({ ...newEvent, nepaliTitle: e.target.value })}
                  placeholder="e.g. काठमाडौँ टेक एक्स्पो तथा स्टार्टअप भेटघाट"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-hidden focus:border-blue-500 font-sans"
                />
              </div>

              {/* Category & Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Event Category
                  </label>
                  <select
                    value={newEvent.category}
                    onChange={(e) => setNewEvent({ ...newEvent, category: e.target.value as any })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-hidden focus:border-blue-500"
                  >
                    <option value="expo">Business Expo / Trade Fair</option>
                    <option value="conference">Conference / Summit</option>
                    <option value="networking">Networking / Pitch Night</option>
                    <option value="workshop">Workshop / Training</option>
                    <option value="opening">Grand Opening / Launch</option>
                    <option value="holiday">Festival / Holiday</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Event Date (A.D.) *
                  </label>
                  <input
                    type="date"
                    required
                    value={newEvent.date}
                    onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-hidden focus:border-blue-500"
                  />
                </div>
              </div>

              {/* Quick Creation Toggle: "Include details later on" */}
              <div className="p-3.5 rounded-2xl bg-blue-950/40 border border-blue-800/60 flex items-start gap-3">
                <input
                  type="checkbox"
                  id="addDetailsLater"
                  checked={newEvent.addDetailsLater}
                  onChange={(e) => setNewEvent({ ...newEvent, addDetailsLater: e.target.checked })}
                  className="mt-0.5 rounded-md border-slate-700 text-blue-600 focus:ring-blue-500 cursor-pointer"
                />
                <label htmlFor="addDetailsLater" className="text-xs text-slate-300 cursor-pointer">
                  <strong className="text-blue-300 font-bold block">Quick Event: I will include full venue, tickets & description later</strong>
                  Save basic title and date now; you can add complete details anytime via the event editor.
                </label>
              </div>

              {/* Optional Full Details if user unchecks "add details later" */}
              {!newEvent.addDetailsLater && (
                <div className="space-y-3 pt-2 animate-in fade-in duration-200">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Location / Venue</label>
                      <input
                        type="text"
                        value={newEvent.location}
                        onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                        placeholder="e.g. Bhrikutimandap Exhibition Hall"
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Time Schedule</label>
                      <input
                        type="text"
                        value={newEvent.time}
                        onChange={(e) => setNewEvent({ ...newEvent, time: e.target.value })}
                        placeholder="10:00 AM - 05:00 PM"
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Organizer Name</label>
                    <input
                      type="text"
                      value={newEvent.organizer}
                      onChange={(e) => setNewEvent({ ...newEvent, organizer: e.target.value })}
                      placeholder="e.g. Nepal Entrepreneurs Hub"
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Description</label>
                    <textarea
                      rows={3}
                      value={newEvent.description}
                      onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                      placeholder="Describe the event, agenda, speakers, and instructions..."
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white"
                    />
                  </div>
                </div>
              )}

              {/* Submit Buttons */}
              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsSubmitModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingEvent}
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/30 cursor-pointer disabled:opacity-50"
                >
                  {isSubmittingEvent ? 'Saving...' : 'Add Event to Calendar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT EVENT DETAILS MODAL (Include details later on) */}
      {isEditModalOpen && eventToEdit && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative my-8 animate-in zoom-in-95">
            <button
              onClick={() => setIsEditModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-3">
              <span className="p-2 rounded-xl bg-emerald-600/20 text-emerald-400">
                <Edit3 className="w-5 h-5" />
              </span>
              <div>
                <h2 className="text-xl font-extrabold text-white font-['Outfit']">
                  Edit & Complete Event Details
                </h2>
                <p className="text-xs text-slate-400">
                  Update location, schedule, ticketing, and comprehensive description.
                </p>
              </div>
            </div>

            <form onSubmit={handleSaveEventDetails} className="space-y-4">
              {/* Title */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Event Title *</label>
                <input
                  type="text"
                  required
                  value={eventToEdit.title}
                  onChange={(e) => setEventToEdit({ ...eventToEdit, title: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                />
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Date (A.D.)</label>
                  <input
                    type="date"
                    required
                    value={eventToEdit.date}
                    onChange={(e) => setEventToEdit({ ...eventToEdit, date: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Time Schedule</label>
                  <input
                    type="text"
                    value={eventToEdit.time}
                    onChange={(e) => setEventToEdit({ ...eventToEdit, time: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                  />
                </div>
              </div>

              {/* Venue & City */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Venue / Address</label>
                  <input
                    type="text"
                    value={eventToEdit.location}
                    onChange={(e) => setEventToEdit({ ...eventToEdit, location: e.target.value })}
                    placeholder="e.g. Aloft Kathmandu, Chhaya Center"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">City</label>
                  <input
                    type="text"
                    value={eventToEdit.city || ''}
                    onChange={(e) => setEventToEdit({ ...eventToEdit, city: e.target.value })}
                    placeholder="Kathmandu"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                  />
                </div>
              </div>

              {/* Organizer & Tickets */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Organizer</label>
                  <input
                    type="text"
                    value={eventToEdit.organizer}
                    onChange={(e) => setEventToEdit({ ...eventToEdit, organizer: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Ticket / Pricing</label>
                  <input
                    type="text"
                    value={eventToEdit.ticketInfo || ''}
                    onChange={(e) => setEventToEdit({ ...eventToEdit, ticketInfo: e.target.value })}
                    placeholder="Free Entry / NPR 200"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                  />
                </div>
              </div>

              {/* Comprehensive Description */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Full Event Description & Program Agenda
                </label>
                <textarea
                  rows={4}
                  required
                  value={eventToEdit.description}
                  onChange={(e) => setEventToEdit({ ...eventToEdit, description: e.target.value })}
                  placeholder="Provide comprehensive details about this event..."
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-hidden focus:border-emerald-500"
                />
              </div>

              {/* Actions */}
              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/30 cursor-pointer"
                >
                  Save & Publish Details
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
