import React, { useState } from 'react';
import { CalendarEvent, PluginSettings } from '../../types';
import { getDaysInMonth, getMonthName, getHijriParts } from '../../services/dateService';
import { TRANSLATIONS } from '../../constants';
import CalendarCell from './CalendarCell';
import EventPopup from './EventPopup';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Moon, ExternalLink } from 'lucide-react';

interface CalendarWidgetProps {
  events: CalendarEvent[];
  settings: PluginSettings;
}

type CalendarSystem = 'gregorian' | 'hijri';

const CalendarWidget: React.FC<CalendarWidgetProps> = ({ events, settings }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [calendarSystem, setCalendarSystem] = useState<CalendarSystem>('gregorian');

  const t = TRANSLATIONS[settings.language];
  const isRTL = settings.language === 'ar';

  // Month Navigation
  const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));

  // Calendar Grid Generation
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  
  // Padding for start of month
  // Note: getDay() returns 0 for Sunday. In RTL contexts (starting Sunday), the grid remains same.
  const startDay = daysInMonth[0].getDay(); 
  const emptyDays = Array(startDay).fill(null);

  const handleDayClick = (date: Date) => {
    setSelectedDate(date);
    setIsModalOpen(true);
  };

  const getEventsForDate = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    return events.filter(e => e.date === dateStr);
  };

  // Dynamic Header Title
  const getHeaderTitle = () => {
    if (calendarSystem === 'gregorian') {
      return getMonthName(currentDate, settings.language);
    } else {
      if (daysInMonth.length === 0) return '';
      const startParts = getHijriParts(daysInMonth[0], settings.language);
      const endParts = getHijriParts(daysInMonth[daysInMonth.length - 1], settings.language);
      
      // If month spans one Hijri month (rare but checking equality)
      if (startParts.month === endParts.month) {
        return `${startParts.month} ${startParts.year}`;
      }
      // If spanning two months in same year
      if (startParts.year === endParts.year) {
        return `${startParts.month} - ${endParts.month} ${startParts.year}`;
      }
      // Spanning years
      return `${startParts.month} ${startParts.year} - ${endParts.month} ${endParts.year}`;
    }
  };

  const weekDays = [t.sun, t.mon, t.tue, t.wed, t.thu, t.fri, t.sat];

  return (
    <div 
      className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden font-sans"
      style={{ fontFamily: settings.fontFamily }}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* Calendar Header */}
      <div 
        className="flex flex-col md:flex-row items-center justify-between p-4 md:p-6 text-white gap-4"
        style={{ backgroundColor: settings.primaryColor }}
      >
        
        {/* Navigation Controls */}
        <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-start order-2 md:order-1">
            <button onClick={isRTL ? nextMonth : prevMonth} className="p-2 hover:bg-white/20 rounded-full transition-colors">
               {isRTL ? <ChevronRight size={24} /> : <ChevronLeft size={24} />}
            </button>
            <h2 className="text-xl md:text-2xl font-bold tracking-tight text-center min-w-[200px]">
              {getHeaderTitle()}
            </h2>
            <button onClick={isRTL ? prevMonth : nextMonth} className="p-2 hover:bg-white/20 rounded-full transition-colors">
               {isRTL ? <ChevronLeft size={24} /> : <ChevronRight size={24} />}
            </button>
        </div>

        {/* System Toggle */}
        <div className="bg-black/20 p-1 rounded-lg flex items-center order-1 md:order-2 self-end md:self-auto">
          <button
            onClick={() => setCalendarSystem('gregorian')}
            className={`
              flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all
              ${calendarSystem === 'gregorian' ? 'bg-white shadow-sm' : 'text-white/80 hover:bg-white/10'}
            `}
            style={{ color: calendarSystem === 'gregorian' ? settings.primaryColor : undefined }}
          >
            <CalendarIcon size={14} />
            <span>{t.gregorian}</span>
          </button>
          <button
            onClick={() => setCalendarSystem('hijri')}
            className={`
              flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all
              ${calendarSystem === 'hijri' ? 'bg-white shadow-sm' : 'text-white/80 hover:bg-white/10'}
            `}
            style={{ color: calendarSystem === 'hijri' ? settings.primaryColor : undefined }}
          >
            <Moon size={14} />
            <span>{t.hijri}</span>
          </button>
        </div>
      </div>

      {/* Weekday Headers */}
      <div className="grid grid-cols-7 bg-gray-50 border-b border-gray-200">
        {weekDays.map(day => (
          <div key={day} className="py-3 text-center text-xs md:text-sm font-semibold text-gray-500 uppercase tracking-wider">
            {day}
          </div>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7">
        {emptyDays.map((_, i) => (
          <div key={`empty-${i}`} className="h-24 md:h-32 bg-gray-50 border border-gray-100" />
        ))}
        {daysInMonth.map((date) => (
          <CalendarCell
            key={date.toISOString()}
            date={date}
            events={getEventsForDate(date)}
            onClick={() => handleDayClick(date)}
            isCurrentMonth={true}
            calendarSystem={calendarSystem}
            settings={settings}
          />
        ))}
      </div>
      
      {/* Powered By Footer */}
      <div className="bg-gray-50 p-2 border-t border-gray-200 flex justify-center">
         <a 
           href="https://soft-hive.com" 
           target="_blank" 
           rel="noopener noreferrer" 
           className="flex items-center gap-1 text-[10px] text-gray-400 hover:text-gray-600 transition-colors"
         >
           {t.poweredBy} <span className="font-bold">SoftHive</span>
           <ExternalLink size={10} />
         </a>
      </div>

      <EventPopup
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        date={selectedDate}
        events={selectedDate ? getEventsForDate(selectedDate) : []}
        settings={settings}
      />
    </div>
  );
};

export default CalendarWidget;