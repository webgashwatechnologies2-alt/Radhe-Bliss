'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  LocateFixed,
  MapPin,
  Minus,
  Plus,
  Search,
  Users,
} from 'lucide-react';

import tripBarBgImg from '@/images/hero/toptravelbar.jpg';

interface PackageTripBarProps {
  destinationName: string;
  onSummaryChange?: (summary: string) => void;
}

interface RoomState {
  adults: number;
  children: number;
}

const POPULAR_CITIES = [
  { city: 'New Delhi', state: 'Delhi, India', tag: 'HUB' },
  { city: 'Chandigarh', state: 'Chandigarh, India', tag: 'HUB' },
  { city: 'Mumbai', state: 'Maharashtra, India', tag: 'CITY' },
  { city: 'Bengaluru', state: 'Karnataka, India', tag: 'CITY' },
  { city: 'Jaipur', state: 'Rajasthan, India', tag: 'CITY' },
  { city: 'Amritsar', state: 'Punjab, India', tag: 'CITY' },
  { city: 'Ahmedabad', state: 'Gujarat, India', tag: 'CITY' },
  { city: 'Kolkata', state: 'West Bengal, India', tag: 'CITY' },
  { city: 'Pune', state: 'Maharashtra, India', tag: 'CITY' },
  { city: 'Hyderabad', state: 'Telangana, India', tag: 'CITY' },
  { city: 'Kochi', state: 'Kerala, India', tag: 'CITY' },
  { city: 'Dehradun', state: 'Uttarakhand, India', tag: 'CITY' },
];

const WEEKDAYS = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

function formatDateLabel(date: Date | null) {
  if (!date) return 'Pick a date';
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function formatMonthTitle(year: number, month: number) {
  return new Date(year, month, 1).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });
}

export function PackageTripBar({
  destinationName,
  onSummaryChange,
}: PackageTripBarProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [openMenu, setOpenMenu] = useState<'city' | 'date' | 'guests' | null>(null);

  // City state
  const [city, setCity] = useState('New Delhi');
  const [cityQuery, setCityQuery] = useState('');

  // Date state
  const today = new Date();
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());

  // Rooms & Guests state
  const [rooms, setRooms] = useState<RoomState[]>([{ adults: 2, children: 0 }]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const totalAdults = rooms.reduce((sum, r) => sum + r.adults, 0);
  const totalChildren = rooms.reduce((sum, r) => sum + r.children, 0);
  const guestLabel = `${totalAdults} ${totalAdults === 1 ? 'Adult' : 'Adults'}${
    totalChildren > 0
      ? `, ${totalChildren} ${totalChildren === 1 ? 'Child' : 'Children'}`
      : ''
  }, ${rooms.length} ${rooms.length === 1 ? 'Room' : 'Rooms'}`;

  const filteredCities = POPULAR_CITIES.filter(
    (item) =>
      item.city.toLowerCase().includes(cityQuery.toLowerCase()) ||
      item.state.toLowerCase().includes(cityQuery.toLowerCase())
  );

  const handleApplyGuests = () => {
    onSummaryChange?.(
      `${totalAdults} ${totalAdults === 1 ? 'Adult' : 'Adults'}${
        totalChildren > 0 ? `, ${totalChildren} Child` : ''
      }`
    );
    setOpenMenu(null);
  };

  const updateRoom = (
    index: number,
    field: 'adults' | 'children',
    delta: number
  ) => {
    setRooms((prev) =>
      prev.map((room, i) => {
        if (i !== index) return room;
        const min = field === 'adults' ? 1 : 0;
        const max = field === 'adults' ? 6 : 4;
        const nextVal = Math.min(max, Math.max(min, room[field] + delta));
        return { ...room, [field]: nextVal };
      })
    );
  };

  const addRoom = () => {
    if (rooms.length >= 4) return;
    setRooms((prev) => [...prev, { adults: 2, children: 0 }]);
  };

  const removeRoom = (index: number) => {
    if (rooms.length <= 1) return;
    setRooms((prev) => prev.filter((_, i) => i !== index));
  };

  const shiftMonth = (delta: number) => {
    const next = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
  };

  const renderCalendarMonth = (year: number, month: number) => {
    const daysCount = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    const cells: Array<number | null> = [
      ...Array.from({ length: firstDay }, () => null),
      ...Array.from({ length: daysCount }, (_, i) => i + 1),
    ];

    return (
      <div className="min-w-[230px] flex-1">
        <p className="mb-3 text-center text-sm font-bold text-[#0F172A]">
          {formatMonthTitle(year, month)}
        </p>
        <div className="mb-1.5 grid grid-cols-7 gap-1 text-center text-[10px] font-semibold uppercase tracking-wide text-[#94A3B8]">
          {WEEKDAYS.map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1 text-center">
          {cells.map((day, idx) => {
            if (!day) return <span key={`empty-${idx}`} />;
            const cellDate = new Date(year, month, day);
            const isPast =
              cellDate.setHours(0, 0, 0, 0) <
              new Date().setHours(0, 0, 0, 0);
            const isSelected =
              selectedDate &&
              selectedDate.getFullYear() === year &&
              selectedDate.getMonth() === month &&
              selectedDate.getDate() === day;
            const isToday =
              today.getFullYear() === year &&
              today.getMonth() === month &&
              today.getDate() === day;

            return (
              <button
                key={`${year}-${month}-${day}`}
                type="button"
                disabled={isPast}
                onClick={() => {
                  setSelectedDate(new Date(year, month, day));
                  setOpenMenu(null);
                }}
                className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-medium transition-colors ${
                  isSelected
                    ? 'bg-[#E11D2E] font-bold text-white shadow-xs'
                    : isToday
                      ? 'border border-[#E11D2E]/50 font-bold text-[#E11D2E] hover:bg-[#FFF1F2]'
                      : isPast
                        ? 'cursor-not-allowed text-[#CBD5E1]'
                        : 'text-[#334155] hover:bg-[#FFF1F2] hover:text-[#E11D2E]'
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const nextMonthDate = new Date(viewYear, viewMonth + 1, 1);

  return (
    <div
      ref={containerRef}
      className="relative z-30 border-b border-white/10 bg-[#0B0F1A] bg-cover bg-center py-3 text-white"
      style={{ backgroundImage: `url('${tripBarBgImg.src}')` }}
    >
      {/* Subtle dark overlay taaki text aur dropdown labels clearly dikhein */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#0B0F1A]/70"
      />

      <div className="relative mx-auto flex max-w-[1480px] flex-wrap items-end gap-3 px-4 sm:px-6 lg:px-8">
        {/* LEAVING FROM */}
        <div className="relative w-full min-w-[230px] flex-1 sm:w-auto sm:max-w-[320px]">
          <label className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.08em] text-white/75">
            Leaving From
          </label>
          <button
            type="button"
            onClick={() => setOpenMenu(openMenu === 'city' ? null : 'city')}
            className={`flex h-11 w-full items-center gap-2.5 rounded-xl bg-white px-3.5 text-left text-sm font-medium text-[#0F172A] shadow-sm transition-all ${
              openMenu === 'city'
                ? 'ring-2 ring-[#E11D2E]'
                : 'hover:ring-2 hover:ring-white/60'
            }`}
          >
            <MapPin className="h-4 w-4 shrink-0 text-[#64748B]" aria-hidden="true" />
            <span className="flex-1 truncate">{city || 'Select your city'}</span>
            <ChevronDown
              className={`h-4 w-4 shrink-0 text-[#64748B] transition-transform ${
                openMenu === 'city' ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {openMenu === 'city' && (
            <div className="absolute left-0 top-full z-40 mt-2 w-full min-w-[290px] overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white text-[#0F172A] shadow-[0_18px_40px_rgba(15,23,42,0.22)]">
              <div className="flex items-center gap-2 border-b border-[#F1F5F9] px-3.5 py-2.5">
                <Search className="h-4 w-4 shrink-0 text-[#E11D2E]" aria-hidden="true" />
                <input
                  type="text"
                  value={cityQuery}
                  onChange={(e) => setCityQuery(e.target.value)}
                  placeholder="Select your city"
                  autoFocus
                  className="w-full bg-transparent text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  setCity('New Delhi');
                  setOpenMenu(null);
                }}
                className="flex w-full items-center gap-2.5 border-b border-[#F1F5F9] px-4 py-2.5 text-left text-xs font-semibold text-[#0F172A] transition-colors hover:bg-[#FFF5F5]"
              >
                <LocateFixed className="h-4 w-4 text-[#E11D2E]" aria-hidden="true" />
                <span>Use popular hub (New Delhi)</span>
              </button>

              <div className="max-h-64 overflow-y-auto py-2">
                <p className="px-4 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                  Popular Departure Cities for {destinationName}
                </p>
                {filteredCities.map((item) => (
                  <button
                    key={item.city}
                    type="button"
                    onClick={() => {
                      setCity(item.city);
                      setCityQuery('');
                      setOpenMenu(null);
                    }}
                    className="flex w-full items-start gap-3 px-4 py-2.5 text-left transition-colors hover:bg-[#F8FAFC]"
                  >
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#94A3B8]" aria-hidden="true" />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-[#0F172A]">
                          {item.city}
                        </span>
                        <span className="rounded bg-[#ECFDF5] px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-[#059669]">
                          {item.tag}
                        </span>
                      </div>
                      <p className="truncate text-[11px] text-[#64748B]">{item.state}</p>
                    </div>
                  </button>
                ))}
                {filteredCities.length === 0 && (
                  <p className="px-4 py-4 text-center text-xs text-[#64748B]">
                    No matching city found.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* DEPARTURE DATE */}
        <div className="relative w-full min-w-[180px] sm:w-[210px]">
          <label className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.08em] text-white/75">
            Departure Date
          </label>
          <button
            type="button"
            onClick={() => setOpenMenu(openMenu === 'date' ? null : 'date')}
            className={`flex h-11 w-full items-center gap-2.5 rounded-xl bg-white px-3.5 text-left text-sm font-medium text-[#0F172A] shadow-sm transition-all ${
              openMenu === 'date'
                ? 'ring-2 ring-[#E11D2E]'
                : 'hover:ring-2 hover:ring-white/60'
            }`}
          >
            <Calendar className="h-4 w-4 shrink-0 text-[#64748B]" aria-hidden="true" />
            <span
              className={`flex-1 truncate ${
                selectedDate ? 'text-[#0F172A]' : 'text-[#64748B]'
              }`}
            >
              {formatDateLabel(selectedDate)}
            </span>
            <ChevronDown
              className={`h-4 w-4 shrink-0 text-[#64748B] transition-transform ${
                openMenu === 'date' ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {openMenu === 'date' && (
            <div className="absolute left-0 top-full z-40 mt-2 rounded-2xl border border-[#E2E8F0] bg-white p-4 text-[#0F172A] shadow-[0_18px_40px_rgba(15,23,42,0.22)] sm:p-5">
              <div className="mb-2 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => shiftMonth(-1)}
                  aria-label="Previous month"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E2E8F0] text-[#475569] transition-colors hover:border-[#E11D2E] hover:text-[#E11D2E]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => shiftMonth(1)}
                  aria-label="Next month"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#F8C6C8] bg-[#FFF5F5] text-[#E11D2E] transition-colors hover:bg-[#E11D2E] hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
              <div className="flex flex-col gap-6 md:flex-row">
                {renderCalendarMonth(viewYear, viewMonth)}
                <div className="hidden md:block">
                  {renderCalendarMonth(
                    nextMonthDate.getFullYear(),
                    nextMonthDate.getMonth()
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ROOMS & GUESTS */}
        <div className="relative w-full min-w-[200px] sm:w-[230px]">
          <label className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.08em] text-white/75">
            Rooms &amp; Guests
          </label>
          <button
            type="button"
            onClick={() => setOpenMenu(openMenu === 'guests' ? null : 'guests')}
            className={`flex h-11 w-full items-center gap-2.5 rounded-xl bg-white px-3.5 text-left text-sm font-medium text-[#0F172A] shadow-sm transition-all ${
              openMenu === 'guests'
                ? 'ring-2 ring-[#E11D2E]'
                : 'hover:ring-2 hover:ring-white/60'
            }`}
          >
            <Users className="h-4 w-4 shrink-0 text-[#64748B]" aria-hidden="true" />
            <span className="flex-1 truncate tabular-nums">{guestLabel}</span>
            <ChevronDown
              className={`h-4 w-4 shrink-0 text-[#64748B] transition-transform ${
                openMenu === 'guests' ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {openMenu === 'guests' && (
            <div className="absolute left-0 top-full z-40 mt-2 w-[310px] overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-4 text-[#0F172A] shadow-[0_18px_40px_rgba(15,23,42,0.22)] sm:left-auto sm:right-0">
              <div className="mb-3 flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF1F2] text-[#E11D2E]">
                  <Users className="h-4 w-4" aria-hidden="true" />
                </div>
                <p className="text-sm font-bold text-[#0F172A]">Rooms &amp; Guests</p>
              </div>

              <div className="max-h-64 space-y-3 overflow-y-auto pr-0.5">
                {rooms.map((room, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] p-3"
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                        Room {index + 1}
                      </span>
                      {rooms.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeRoom(index)}
                          className="text-[11px] font-semibold text-[#E11D2E] hover:underline"
                        >
                          Remove
                        </button>
                      )}
                    </div>

                    <div className="flex items-center justify-between py-1.5">
                      <div>
                        <p className="text-xs font-bold text-[#0F172A]">Adults</p>
                        <p className="text-[10px] text-[#64748B]">Above 12 years</p>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => updateRoom(index, 'adults', -1)}
                          aria-label="Decrease adults"
                          className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#475569] transition-colors hover:border-[#E11D2E] hover:text-[#E11D2E]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-5 text-center text-xs font-bold tabular-nums text-[#0F172A]">
                          {String(room.adults).padStart(2, '0')}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateRoom(index, 'adults', 1)}
                          aria-label="Increase adults"
                          className="flex h-7 w-7 items-center justify-center rounded-full border border-[#F8C6C8] bg-white text-[#E11D2E] transition-colors hover:bg-[#FFF1F2]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="mt-1 flex items-center justify-between border-t border-[#E2E8F0]/70 py-1.5">
                      <div>
                        <p className="text-xs font-bold text-[#0F172A]">Children</p>
                        <p className="text-[10px] text-[#64748B]">Below 12 years</p>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => updateRoom(index, 'children', -1)}
                          aria-label="Decrease children"
                          className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#475569] transition-colors hover:border-[#E11D2E] hover:text-[#E11D2E]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-5 text-center text-xs font-bold tabular-nums text-[#0F172A]">
                          {String(room.children).padStart(2, '0')}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateRoom(index, 'children', 1)}
                          aria-label="Increase children"
                          className="flex h-7 w-7 items-center justify-center rounded-full border border-[#F8C6C8] bg-white text-[#E11D2E] transition-colors hover:bg-[#FFF1F2]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {rooms.length < 4 && (
                <button
                  type="button"
                  onClick={addRoom}
                  className="mt-3 flex h-9 w-full items-center justify-center gap-1.5 rounded-xl border border-[#F8C6C8] bg-[#FFF8F8] text-xs font-semibold text-[#E11D2E] transition-colors hover:bg-[#FFF1F2]"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add Another Room</span>
                </button>
              )}

              <div className="mt-4 flex items-center justify-between border-t border-[#F1F5F9] pt-3">
                <span className="text-[11px] font-medium tabular-nums text-[#64748B]">
                  {guestLabel}
                </span>
                <button
                  type="button"
                  onClick={handleApplyGuests}
                  className="rounded-lg bg-gradient-to-r from-[#E11D2E] to-[#F97316] px-5 py-2 text-xs font-bold text-white shadow-sm transition-opacity hover:opacity-95"
                >
                  Apply
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
