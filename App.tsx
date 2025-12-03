import React, { useState } from 'react';
import { INITIAL_EVENTS, TRANSLATIONS, FONTS } from './constants';
import { CalendarEvent, PluginSettings } from './types';
import CalendarWidget from './components/frontend/CalendarWidget';
import AdminDashboard from './components/admin/AdminDashboard';
import { LayoutDashboard, Calendar as CalendarIcon } from 'lucide-react';

function App() {
  const [view, setView] = useState<'frontend' | 'admin'>('frontend');
  const [events, setEvents] = useState<CalendarEvent[]>(INITIAL_EVENTS);
  const [settings, setSettings] = useState<PluginSettings>({
    primaryColor: '#059669', // Emerald-600
    fontFamily: FONTS[0].value, // Cairo
    language: 'ar' // Default to Arabic
  });

  const t = TRANSLATIONS[settings.language];
  const isRTL = settings.language === 'ar';

  return (
    <div 
      className="min-h-screen bg-slate-50 text-gray-800"
      style={{ fontFamily: settings.fontFamily }}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* Navigation Header */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg text-white" style={{ backgroundColor: settings.primaryColor }}>
                <CalendarIcon size={24} />
              </div>
              <span 
                className="text-xl font-bold bg-clip-text text-transparent"
                style={{ backgroundImage: `linear-gradient(to right, ${settings.primaryColor}, #333)` }}
              >
                SoftHive Islamic Calendar
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={() => setView('frontend')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  view === 'frontend' 
                    ? 'bg-gray-100 ring-1 ring-gray-200' 
                    : 'text-gray-500 hover:bg-gray-50'
                }`}
                style={{ color: view === 'frontend' ? settings.primaryColor : undefined }}
              >
                <CalendarIcon size={16} />
                {t.frontend}
              </button>
              <button
                onClick={() => setView('admin')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  view === 'admin' 
                    ? 'bg-gray-100 ring-1 ring-gray-200' 
                    : 'text-gray-500 hover:bg-gray-50'
                }`}
                style={{ color: view === 'admin' ? settings.primaryColor : undefined }}
              >
                <LayoutDashboard size={16} />
                {t.admin}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {view === 'frontend' ? (
          <div className="space-y-6 animate-in fade-in duration-500">
            <div className="text-center mb-10">
              <h1 className="text-3xl font-bold text-gray-900">{t.gregorian} & {t.hijri}</h1>
              <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
                {settings.language === 'ar' 
                  ? 'اكتشف الأحداث الإسلامية القادمة. انقر فوق أي يوم يحمل رمزًا لعرض التفاصيل.'
                  : 'Explore upcoming Islamic events. Click on any day with an icon to view details.'}
              </p>
            </div>
            
            <CalendarWidget events={events} settings={settings} />
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900">{t.admin}</h1>
                <p className="text-gray-500">
                  {settings.language === 'ar' 
                    ? 'إدارة الأحداث وإعدادات العرض الخاصة بالإضافة.'
                    : 'Manage your calendar events and display settings.'}
                </p>
            </div>
            <AdminDashboard 
              events={events} 
              setEvents={setEvents} 
              settings={settings}
              setSettings={setSettings}
            />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;