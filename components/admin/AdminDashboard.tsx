import React, { useState } from 'react';
import { CalendarEvent, PluginSettings } from '../../types';
import { ICON_LIBRARY, getIconComponent, FONTS, TRANSLATIONS } from '../../constants';
import { Trash2, Edit2, Plus, Calendar as CalendarIcon, Settings, Copy, Check } from 'lucide-react';
import Modal from '../ui/Modal';

interface AdminDashboardProps {
  events: CalendarEvent[];
  setEvents: React.Dispatch<React.SetStateAction<CalendarEvent[]>>;
  settings: PluginSettings;
  setSettings: React.Dispatch<React.SetStateAction<PluginSettings>>;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ events, setEvents, settings, setSettings }) => {
  const [activeTab, setActiveTab] = useState<'events' | 'settings'>('events');
  const [isEditing, setIsEditing] = useState(false);
  const [currentEvent, setCurrentEvent] = useState<Partial<CalendarEvent>>({});
  const [copied, setCopied] = useState(false);

  const t = TRANSLATIONS[settings.language];
  const isRTL = settings.language === 'ar';

  const handleCopyShortcode = () => {
    navigator.clipboard.writeText('[softhive_hijri_calendar]');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDelete = (id: string) => {
    if (window.confirm(t.deleteConfirm)) {
      setEvents(prev => prev.filter(e => e.id !== id));
    }
  };

  const handleEdit = (event: CalendarEvent) => {
    setCurrentEvent({ ...event });
    setIsEditing(true);
  };

  const handleAddNew = () => {
    setCurrentEvent({
      id: Date.now().toString(),
      type: 'hijri',
      isHoliday: false,
      icon: 'crescent',
      date: new Date().toISOString().split('T')[0],
      title: '',
      description: ''
    });
    setIsEditing(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentEvent.title || !currentEvent.date) return;

    setEvents(prev => {
      const exists = prev.find(ev => ev.id === currentEvent.id);
      if (exists) {
        return prev.map(ev => ev.id === currentEvent.id ? currentEvent as CalendarEvent : ev);
      }
      return [...prev, currentEvent as CalendarEvent];
    });
    setIsEditing(false);
  };

  return (
    <div 
      className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden" 
      dir={isRTL ? 'rtl' : 'ltr'} 
      style={{ fontFamily: settings.fontFamily }}
    >
      {/* Admin Tabs */}
      <div className="flex border-b border-gray-200 bg-gray-50">
         <button
            onClick={() => setActiveTab('events')}
            className={`flex items-center gap-2 px-6 py-4 font-medium text-sm transition-colors ${
              activeTab === 'events' ? 'bg-white border-t-2 text-gray-900' : 'text-gray-500 hover:text-gray-700'
            }`}
            style={{ borderTopColor: activeTab === 'events' ? settings.primaryColor : 'transparent' }}
         >
            <CalendarIcon size={18} />
            {t.eventsManager}
         </button>
         <button
            onClick={() => setActiveTab('settings')}
            className={`flex items-center gap-2 px-6 py-4 font-medium text-sm transition-colors ${
              activeTab === 'settings' ? 'bg-white border-t-2 text-gray-900' : 'text-gray-500 hover:text-gray-700'
            }`}
            style={{ borderTopColor: activeTab === 'settings' ? settings.primaryColor : 'transparent' }}
         >
            <Settings size={18} />
            {t.settings}
         </button>
      </div>

      {/* Content Area */}
      <div className="p-0">
        {activeTab === 'events' ? (
          <>
            <div className="p-6 border-b border-gray-200 flex justify-between items-center bg-white">
              <div>
                <h2 className="text-xl font-bold text-gray-800">{t.eventsManager}</h2>
              </div>
              <button 
                onClick={handleAddNew}
                className="flex items-center gap-2 px-4 py-2 text-white rounded-lg hover:opacity-90 transition-colors shadow-sm font-medium"
                style={{ backgroundColor: settings.primaryColor }}
              >
                <Plus size={18} />
                {t.addNew}
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-start border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-gray-600 text-sm uppercase tracking-wider">
                    <th className="p-4 font-semibold border-b text-start">{t.iconColumn}</th>
                    <th className="p-4 font-semibold border-b text-start">{t.titleColumn}</th>
                    <th className="p-4 font-semibold border-b text-start">{t.dateColumn}</th>
                    <th className="p-4 font-semibold border-b text-start">{t.typeColumn}</th>
                    <th className="p-4 font-semibold border-b text-end">{t.actionsColumn}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {events.length === 0 ? (
                      <tr>
                          <td colSpan={5} className="p-8 text-center text-gray-500">{t.noEvents}</td>
                      </tr>
                  ) : events.map(event => {
                    const Icon = getIconComponent(event.icon);
                    return (
                      <tr key={event.id} className="hover:bg-gray-50 transition-colors">
                        <td className="p-4">
                          <div className={`p-2 rounded-lg inline-block ${event.isHoliday ? 'bg-amber-100 text-amber-600' : 'bg-gray-100 text-gray-600'}`}>
                            <Icon className="w-5 h-5" />
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="font-medium text-gray-900">{event.title}</div>
                          {event.isHoliday && <span className="text-xs text-amber-600 font-semibold">Public Holiday</span>}
                        </td>
                        <td className="p-4 font-mono text-sm text-gray-600">{event.date}</td>
                        <td className="p-4">
                          <span className={`px-2 py-1 text-xs rounded-full uppercase font-medium ${event.type === 'hijri' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-700'}`}>
                            {event.type}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex justify-end gap-2">
                            <button onClick={() => handleEdit(event)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title={t.editEvent}>
                              <Edit2 size={18} />
                            </button>
                            <button onClick={() => handleDelete(event.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <div className="p-8 max-w-2xl mx-auto space-y-8">
             {/* Shortcode Section */}
             <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                <h3 className="text-lg font-bold text-gray-800 mb-2">{t.shortcodeLabel}</h3>
                <p className="text-sm text-gray-500 mb-4">{t.shortcodeDesc}</p>
                <div className="flex gap-2">
                  <code className="flex-1 block w-full p-3 bg-gray-600 border border-gray-500 rounded-lg font-mono text-white select-all">
                    [softhive_hijri_calendar]
                  </code>
                  <button 
                    onClick={handleCopyShortcode}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    {copied ? <Check size={18} /> : <Copy size={18} />}
                    {copied ? t.shortcodeCopied : t.copyShortcode}
                  </button>
                </div>
             </div>

             <div className="grid gap-6 md:grid-cols-2">
                {/* Language Settings */}
                <div className="space-y-3">
                   <label className="block text-sm font-bold text-gray-700">{t.language}</label>
                   <select 
                    value={settings.language}
                    onChange={(e) => setSettings({...settings, language: e.target.value as any})}
                    className="w-full bg-gray-600 text-white border border-gray-500 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-emerald-500"
                   >
                     <option value="ar">العربية (Arabic)</option>
                     <option value="en">English</option>
                   </select>
                </div>

                {/* Font Family */}
                <div className="space-y-3">
                   <label className="block text-sm font-bold text-gray-700">{t.fontFamily}</label>
                   <select 
                    value={settings.fontFamily}
                    onChange={(e) => setSettings({...settings, fontFamily: e.target.value})}
                    className="w-full bg-gray-600 text-white border border-gray-500 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-emerald-500"
                   >
                      {FONTS.map(font => (
                         <option key={font.name} value={font.value}>{font.name}</option>
                      ))}
                   </select>
                </div>
             </div>

             {/* Primary Color Settings */}
             <div className="space-y-3">
                   <label className="block text-sm font-bold text-gray-700">{t.primaryColor}</label>
                   <div className="flex flex-wrap gap-3">
                     {['#059669', '#2563eb', '#dc2626', '#d97706', '#7c3aed', '#000000'].map(color => (
                       <button
                         key={color}
                         onClick={() => setSettings({...settings, primaryColor: color})}
                         className={`w-10 h-10 rounded-full border-2 transition-transform hover:scale-110 ${settings.primaryColor === color ? 'border-gray-900 scale-110' : 'border-transparent'}`}
                         style={{ backgroundColor: color }}
                       />
                     ))}
                   </div>
              </div>
          </div>
        )}
      </div>

      {/* Edit/Add Modal */}
      <Modal
        isOpen={isEditing}
        onClose={() => setIsEditing(false)}
        title={currentEvent.id ? t.editEvent : t.addNew}
        footer={
          <div className="flex gap-2">
            <button 
              onClick={() => setIsEditing(false)} 
              className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors font-medium"
            >
              {t.cancel}
            </button>
            <button 
              onClick={handleSave} 
              className="px-4 py-2 text-white rounded-lg transition-colors font-medium hover:opacity-90" 
              style={{ backgroundColor: settings.primaryColor }}
            >
              {t.saveEvent}
            </button>
          </div>
        }
      >
        <form className="space-y-4" dir={isRTL ? 'rtl' : 'ltr'}>
           {/* Title Input */}
           <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700">{t.titleColumn}</label>
              <input 
                type="text" 
                value={currentEvent.title || ''}
                onChange={e => setCurrentEvent({...currentEvent, title: e.target.value})}
                className="w-full bg-gray-600 text-white border border-gray-500 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-500 outline-none placeholder-gray-300"
                placeholder={isRTL ? 'مثال: بداية رمضان' : 'Ex: Ramadan Start'}
              />
           </div>

           {/* Date & Type */}
           <div className="grid grid-cols-2 gap-4">
             <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">{t.dateColumn}</label>
                <input 
                  type="date"
                  value={currentEvent.date || ''}
                  onChange={e => setCurrentEvent({...currentEvent, date: e.target.value})}
                  className="w-full bg-gray-600 text-white border border-gray-500 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-500 outline-none"
                />
             </div>
             <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">{t.typeColumn}</label>
                <select
                  value={currentEvent.type || 'hijri'}
                  onChange={e => setCurrentEvent({...currentEvent, type: e.target.value as any})}
                  className="w-full bg-gray-600 text-white border border-gray-500 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-500 outline-none"
                >
                   <option value="hijri">{t.hijri}</option>
                   <option value="gregorian">{t.gregorian}</option>
                </select>
             </div>
           </div>

           {/* Icon Picker */}
           <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">{t.iconColumn}</label>
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 bg-gray-50 p-3 rounded-lg border border-gray-200">
                 {ICON_LIBRARY.map((iconDef) => (
                   <button
                     key={iconDef.key}
                     type="button"
                     onClick={() => setCurrentEvent({...currentEvent, icon: iconDef.key})}
                     title={iconDef.label}
                     className={`
                       flex items-center justify-center p-2 rounded-lg transition-all
                       ${currentEvent.icon === iconDef.key 
                          ? 'bg-white shadow-md ring-2 ring-emerald-500 scale-105 text-emerald-600' 
                          : 'text-gray-400 hover:bg-white hover:text-gray-600'}
                     `}
                   >
                     <iconDef.component className="w-6 h-6" />
                   </button>
                 ))}
              </div>
           </div>

           {/* Holiday Checkbox */}
           <div className="flex items-center gap-2">
              <input 
                type="checkbox" 
                id="isHoliday"
                checked={currentEvent.isHoliday || false}
                onChange={e => setCurrentEvent({...currentEvent, isHoliday: e.target.checked})}
                className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500 border-gray-300"
              />
              <label htmlFor="isHoliday" className="text-sm text-gray-700 font-medium cursor-pointer">
                 {isRTL ? 'هل هذا يوم عطلة رسمية؟' : 'Is Public Holiday?'}
              </label>
           </div>

           {/* Description */}
           <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700">{isRTL ? 'الوصف' : 'Description'}</label>
              <textarea
                value={currentEvent.description || ''}
                onChange={e => setCurrentEvent({...currentEvent, description: e.target.value})}
                rows={3}
                className="w-full bg-gray-600 text-white border border-gray-500 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-500 outline-none placeholder-gray-300"
                placeholder={isRTL ? 'أضف تفاصيل الحدث...' : 'Add event details...'}
              />
           </div>
        </form>
      </Modal>
    </div>
  );
};

export default AdminDashboard;