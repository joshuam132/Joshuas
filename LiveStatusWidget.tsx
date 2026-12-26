'use client';

import React, { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, Clock, MapPin } from 'lucide-react';

export default function LiveStatusWidget() {
  const [now, setNow] = useState<Date | null>(null);
  const [showCalendar, setShowCalendar] = useState(false);
  const [location, setLocation] = useState({
    city: 'Nairobi, Kenya',
    timeZone: 'Africa/Nairobi',
  });

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 1000);

    fetch(`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/location.json`, { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.city && data?.timeZone) {
          setLocation({ city: data.city, timeZone: data.timeZone });
        }
      })
      .catch(() => {});

    return () => clearInterval(timer);
  }, []);

  if (!now) {
    return (
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-[#111827]/70 text-xs text-slate-500">
        <span>Nairobi, Kenya · EAT</span>
      </div>
    );
  }

  const timeString = new Intl.DateTimeFormat('en-GB', {
    timeZone: location.timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(now);

  const tzAbbr =
    new Intl.DateTimeFormat('en-US', {
      timeZone: location.timeZone,
      timeZoneName: 'short',
    })
      .formatToParts(now)
      .find((part) => part.type === 'timeZoneName')?.value || 'EAT';

  const dateString = new Intl.DateTimeFormat('en-US', {
    timeZone: location.timeZone,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(now);

  const localDateObj = new Date(
    now.toLocaleString('en-US', { timeZone: location.timeZone })
  );
  const year = localDateObj.getFullYear();
  const month = localDateObj.getMonth();
  const today = localDateObj.getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={() => setShowCalendar(!showCalendar)}
        className="group inline-flex items-center gap-2.5 sm:gap-3 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-[#111827]/90 backdrop-blur-md shadow-sm hover:border-[#B45309] dark:hover:border-[#D4AF37] transition-all text-xs font-medium text-slate-700 dark:text-slate-200"
        title="Click to toggle calendar"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>

        <span className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300">
          <MapPin className="w-3.5 h-3.5 text-[#B45309] dark:text-[#D4AF37]" />
          {location.city}
        </span>

        <span className="text-slate-300 dark:text-slate-700">|</span>

        <span className="inline-flex items-center gap-1.5 font-mono tabular-nums text-[#0F172A] dark:text-white">
          <Clock className="w-3.5 h-3.5 text-[#B45309] dark:text-[#D4AF37]" />
          {timeString}{' '}
          <span className="text-[10px] text-slate-400">{tzAbbr}</span>
        </span>

        <span className="hidden md:inline text-slate-300 dark:text-slate-700">
          |
        </span>

        <span className="hidden md:inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 group-hover:text-[#B45309] dark:group-hover:text-[#D4AF37] transition-colors">
          <CalendarIcon className="w-3.5 h-3.5" />
          {dateString}
        </span>
      </button>

      {showCalendar && (
        <div className="absolute left-0 sm:right-0 sm:left-auto mt-2 w-64 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] shadow-2xl z-50">
          <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-100 dark:border-slate-800">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0F172A] dark:text-white">
              {localDateObj.toLocaleString('en-US', {
                month: 'long',
                year: 'numeric',
              })}
            </span>
            <span className="text-[11px] px-2 py-0.5 rounded bg-amber-500/10 text-[#B45309] dark:text-[#D4AF37] font-medium">
              {tzAbbr}
            </span>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-semibold text-slate-400 mb-1">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
              <div key={day}>{day}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-xs">
            {Array.from({ length: firstDayOfMonth }).map((_, idx) => (
              <div key={`empty-${idx}`} />
            ))}
            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const dayNum = idx + 1;
              const isToday = dayNum === today;
              return (
                <div
                  key={dayNum}
                  className={`py-1 rounded-lg font-mono text-[11px] ${
                    isToday
                      ? 'bg-[#D4AF37] text-[#0B1120] font-bold shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {dayNum}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
