import React from 'react';
import { CalendarEvent, PluginSettings } from '../../types';
import { getIconComponent } from '../../constants';
import { getHijriParts } from '../../services/dateService';

interface CalendarCellProps {
  date: Date;
  events: CalendarEvent[];
  onClick: (date: Date, events: CalendarEvent[]) => void;
  isCurrentMonth: boolean;
  calendarSystem: 'gregorian' | 'hijri';
  settings: PluginSettings;
}

const CalendarCell: React.FC<CalendarCellProps> = ({ date, events, onClick, isCurrentMonth, calendarSystem, settings }) => {
  const { day: hijriDay, month: hijriMonth } = getHijriParts(date, settings.language);
  const gregDay = date.getDate().toLocaleString(settings.language === 'ar' ? 'ar-EG' : 'en-US');
  const gregMonth = date.toLocaleString(settings.language === 'ar' ? 'ar-EG' : 'en-US', { month: 'short' });

  const isToday = new Date().toDateString() === date.toDateString();
  const hasEvents = events.length > 0;
  
  // Prioritize holiday style if any event is a holiday
  const isHoliday = events.some(e => e.isHoliday);

  // Get main icon (first event's icon)
  const MainIcon = hasEvents ? getIconComponent(events[0].icon) : null;

  // Display Logic
  const primaryNumber = calendarSystem === 'gregorian' ? gregDay : hijriDay;
  const secondaryLabel = calendarSystem === 'gregorian' ? hijriDay : `${gregDay} ${gregMonth}`;
  const secondaryTitle = calendarSystem === 'gregorian' ? `${hijriDay} ${hijriMonth}` : `${gregDay} ${gregMonth} ${date.getFullYear()}`;

  // Use dynamic primary color for Today ring
  const ringStyle = isToday ? { boxShadow: `inset 0 0 0 1px ${settings.primaryColor}` } : {};
  const activeBgStyle = isToday ? { backgroundColor: `${settings.primaryColor}10` } : {}; // 10% opacity

  return (
    <div 
      onClick={() => onClick(date, events)}
      style={{ ...activeBgStyle, ...ringStyle }}
      className={`
        relative h-24 md:h-32 border border-gray-100 p-2 cursor-pointer transition-all duration-200
        hover:shadow-inner group
        ${!isCurrentMonth ? 'bg-gray-50 text-gray-300' : 'bg-white'}
      `}
    >
      <div className="flex justify-between items-start">
        {/* Primary Day Number */}
        <span 
          style={{ color: isToday ? settings.primaryColor : undefined }}
          className={`text-sm md:text-base font-semibold ${!isToday ? 'text-gray-700' : ''}`}
        >
          {primaryNumber}
        </span>
        
        {/* Secondary Day Label */}
        <span 
          className="text-[10px] md:text-xs text-gray-400 font-medium"
          title={secondaryTitle}
        >
          {secondaryLabel}
        </span>
      </div>

      {/* Events Container */}
      <div className="mt-2 flex flex-col items-center justify-center h-full pb-6">
        {hasEvents && MainIcon && (
          <div className={`
            flex flex-col items-center justify-center
            ${isHoliday ? 'text-amber-600' : 'text-emerald-600'}
          `}>
            {/* Override icon color if it's not a holiday to use primary theme, else keep holiday amber */}
            <div style={{ color: !isHoliday ? settings.primaryColor : undefined }}>
               <MainIcon className="w-6 h-6 md:w-8 md:h-8 mb-1 transition-transform group-hover:scale-110" />
            </div>
            
            {/* Dots indicator for multiple events */}
            {events.length > 1 && (
              <div className="flex gap-1 mt-1" style={{ color: !isHoliday ? settings.primaryColor : undefined }}>
                <span className="w-1 h-1 rounded-full bg-current opacity-60"></span>
                <span className="w-1 h-1 rounded-full bg-current opacity-60"></span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CalendarCell;