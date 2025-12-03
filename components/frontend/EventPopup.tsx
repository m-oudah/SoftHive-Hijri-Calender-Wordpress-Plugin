import React from 'react';
import Modal from '../ui/Modal';
import { CalendarEvent, PluginSettings } from '../../types';
import { formatGregorianDate, formatHijriDate } from '../../services/dateService';
import { getIconComponent, TRANSLATIONS } from '../../constants';
import { Calendar as CalendarIcon } from 'lucide-react';

interface EventPopupProps {
  isOpen: boolean;
  onClose: () => void;
  date: Date | null;
  events: CalendarEvent[];
  settings: PluginSettings;
}

const EventPopup: React.FC<EventPopupProps> = ({ isOpen, onClose, date, events, settings }) => {
  if (!date) return null;

  const t = TRANSLATIONS[settings.language];
  const hijriDate = formatHijriDate(date, settings.language);
  const gregDate = formatGregorianDate(date, settings.language);

  const headerContent = (
    <div className="flex flex-col" style={{ fontFamily: settings.fontFamily }}>
        <span className="text-sm uppercase tracking-wider text-gray-500 font-semibold">{gregDate}</span>
        <span 
          className="text-lg font-bold" 
          style={{ color: settings.primaryColor }}
        >
          {hijriDate}
        </span>
    </div>
  );

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={headerContent}>
      <div style={{ fontFamily: settings.fontFamily }} dir={settings.language === 'ar' ? 'rtl' : 'ltr'}>
        {events.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-gray-400">
            <CalendarIcon size={48} className="mb-4 opacity-20" />
            <p>{t.noEvents}</p>
          </div>
        ) : (
          <div className="space-y-4">
            {events.map((event) => {
              const Icon = getIconComponent(event.icon);
              return (
                <div 
                  key={event.id} 
                  className={`
                    relative overflow-hidden rounded-lg border p-4 transition-all
                    ${event.isHoliday 
                      ? 'bg-amber-50 border-amber-200' 
                      : 'bg-white border-gray-200 shadow-sm'
                    }
                  `}
                >
                  <div className="flex items-start gap-4">
                    <div 
                      className="p-3 rounded-full shrink-0 text-white"
                      style={{ 
                        backgroundColor: event.isHoliday ? '#f59e0b' : settings.primaryColor,
                        color: event.isHoliday ? '#78350f' : '#fff'
                       }}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className={`text-lg font-bold ${event.isHoliday ? 'text-amber-900' : 'text-gray-900'}`}>
                        {event.title}
                      </h4>
                      <span className="inline-block px-2 py-0.5 mt-1 text-xs font-medium rounded-full bg-black/5 text-gray-600 uppercase tracking-wide">
                          {event.type === 'hijri' ? t.hijri : t.gregorian}
                      </span>
                      <p className="mt-2 text-gray-600 text-sm leading-relaxed">
                        {event.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Modal>
  );
};

export default EventPopup;