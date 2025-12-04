import React from 'react';
import { Moon, Info, BookOpen, Flag, Landmark } from 'lucide-react';
import { IconDefinition } from './types';

// Custom SVG Components
const KaabaIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M4 7v11h16V7l-8-4-8 4z" />
    <path d="M4 10h16" />
    <path d="M12 3v15" />
    <rect x="9" y="13" width="6" height="4" rx="1" />
  </svg>
);

const SheepIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 5c-2.5 0-4.5 1.5-5 3.5C6 8 4 9 4 11c0 2 1.5 3.5 3.5 4 .5 2 2.5 3.5 5 3.5s4.5-1.5 5-3.5c2-.5 3.5-2 3.5-4 0-2-2-3-3-2.5-.5-2-2.5-3.5-5-3.5z" />
    <path d="M8 15v4" />
    <path d="M16 15v4" />
    <path d="M15 8c1-1 2-2 3-2" />
    <path d="M9 8C8 7 7 6 6 6" />
  </svg>
);

const LanternIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 2v2" />
    <path d="M6 6h12l2 10-2 4H6l-2-4 2-10z" />
    <path d="M12 10v4" />
    <path d="M8 14h8" />
    <path d="M6 6l6-4 6 4" />
  </svg>
);

export const ICON_LIBRARY: IconDefinition[] = [
  { key: 'crescent', label: 'Crescent (Month Start)', component: ({ className }) => <Moon className={className} /> },
  { key: 'mosque', label: 'Mosque (Jumu\'ah)', component: ({ className }) => <Landmark className={className} /> },
  { key: 'kaaba', label: 'Kaaba (Hajj/Umrah)', component: KaabaIcon },
  { key: 'sheep', label: 'Sheep (Eid Al-Adha)', component: SheepIcon },
  { key: 'lantern', label: 'Lantern (Ramadan)', component: LanternIcon },
  { key: 'quran', label: 'Quran (Completion)', component: ({ className }) => <BookOpen className={className} /> },
  { key: 'fireworks', label: 'Celebration', component: ({ className }) => <Flag className={className} /> },
  { key: 'info', label: 'Info / Note', component: ({ className }) => <Info className={className} /> },
];

export const getIconComponent = (key: string): React.FC<{ className?: string }> => {
  const iconDef = ICON_LIBRARY.find(i => i.key === key);
  return iconDef ? iconDef.component : ICON_LIBRARY[0].component; 
};

export const INITIAL_EVENTS: import('./types').CalendarEvent[] = [
  // --- 2024 Events ---
  {
    id: '1',
    title: 'بداية شهر رمضان المبارك',
    date: '2024-03-11',
    type: 'hijri',
    isHoliday: true,
    icon: 'lantern',
    description: 'أول أيام شهر رمضان المبارك 1445هـ. يبدأ الصيام من الفجر حتى غروب الشمس.'
  },
  {
    id: '2',
    title: 'ليلة القدر',
    date: '2024-04-05',
    type: 'hijri',
    isHoliday: true,
    icon: 'quran',
    description: 'ليلة مباركة خير من ألف شهر، يُتحرى فيها قيام الليل والدعاء.'
  },
  {
    id: '3',
    title: 'عيد الفطر المبارك',
    date: '2024-04-10',
    type: 'hijri',
    isHoliday: true,
    icon: 'fireworks',
    description: 'أول أيام عيد الفطر السعيد، يوم فرح وسرور بعد إتمام صيام رمضان.'
  },
  {
    id: '4',
    title: 'يوم عرفة',
    date: '2024-06-15',
    type: 'hijri',
    isHoliday: true,
    icon: 'kaaba',
    description: 'ركن الحج الأعظم، يوم الدعاء والتضرع، وصيامه يكفر سنتين.'
  },
  {
    id: '5',
    title: 'عيد الأضحى المبارك',
    date: '2024-06-16',
    type: 'hijri',
    isHoliday: true,
    icon: 'sheep',
    description: 'عيد النحر، إحياءً لسنة نبي الله إبراهيم عليه السلام.'
  },
  {
    id: '6',
    title: 'رأس السنة الهجرية 1446',
    date: '2024-07-07',
    type: 'hijri',
    isHoliday: true,
    icon: 'crescent',
    description: 'بداية العام الهجري الجديد 1446 هـ.'
  },
  {
    id: '7',
    title: 'يوم عاشوراء',
    date: '2024-07-16',
    type: 'hijri',
    isHoliday: false,
    icon: 'info',
    description: 'اليوم العاشر من محرم، يوم نجى الله فيه موسى عليه السلام.'
  },
  {
    id: '8',
    title: 'المولد النبوي الشريف',
    date: '2024-09-15',
    type: 'hijri',
    isHoliday: true,
    icon: 'mosque',
    description: 'ذكرى مولد سيد الخلق محمد صلى الله عليه وسلم.'
  },
  // --- 2025 Events ---
  {
    id: '9',
    title: 'الإسراء والمعراج',
    date: '2025-01-27',
    type: 'hijri',
    isHoliday: false,
    icon: 'mosque',
    description: 'ذكرى رحلة الإسراء والمعراج للنبي محمد صلى الله عليه وسلم 1446هـ.'
  },
  {
    id: '10',
    title: 'بداية شهر رمضان المبارك',
    date: '2025-03-01',
    type: 'hijri',
    isHoliday: true,
    icon: 'lantern',
    description: 'أول أيام شهر رمضان المبارك 1446هـ.'
  },
  {
    id: '11',
    title: 'ليلة القدر',
    date: '2025-03-27',
    type: 'hijri',
    isHoliday: true,
    icon: 'quran',
    description: 'ليلة مباركة خير من ألف شهر 1446هـ.'
  },
  {
    id: '12',
    title: 'عيد الفطر المبارك',
    date: '2025-03-30',
    type: 'hijri',
    isHoliday: true,
    icon: 'fireworks',
    description: 'أول أيام عيد الفطر السعيد 1446هـ.'
  },
  {
    id: '13',
    title: 'يوم عرفة',
    date: '2025-06-05',
    type: 'hijri',
    isHoliday: true,
    icon: 'kaaba',
    description: 'ركن الحج الأعظم 1446هـ.'
  },
  {
    id: '14',
    title: 'عيد الأضحى المبارك',
    date: '2025-06-06',
    type: 'hijri',
    isHoliday: true,
    icon: 'sheep',
    description: 'عيد النحر 1446هـ.'
  },
  {
    id: '15',
    title: 'رأس السنة الهجرية 1447',
    date: '2025-06-26',
    type: 'hijri',
    isHoliday: true,
    icon: 'crescent',
    description: 'بداية العام الهجري الجديد 1447 هـ.'
  },
  {
    id: '16',
    title: 'يوم عاشوراء',
    date: '2025-07-05',
    type: 'hijri',
    isHoliday: false,
    icon: 'info',
    description: 'اليوم العاشر من محرم 1447هـ.'
  },
  {
    id: '17',
    title: 'المولد النبوي الشريف',
    date: '2025-09-04',
    type: 'hijri',
    isHoliday: true,
    icon: 'mosque',
    description: 'ذكرى مولد سيد الخلق محمد صلى الله عليه وسلم 1447هـ.'
  }
];

export const FONTS = [
  { name: 'Cairo', value: "'Cairo', sans-serif" },
  { name: 'Tajawal', value: "'Tajawal', sans-serif" },
  { name: 'Amiri', value: "'Amiri', serif" },
  { name: 'Inter', value: "'Inter', sans-serif" },
];

export const TRANSLATIONS = {
  en: {
    gregorian: 'Gregorian',
    hijri: 'Hijri',
    events: 'Events',
    noEvents: 'No events scheduled for this day.',
    poweredBy: 'Powered by',
    frontend: 'Frontend Widget',
    admin: 'Admin Dashboard',
    settings: 'Settings',
    eventsManager: 'Events Manager',
    addNew: 'Add New Event',
    editEvent: 'Edit Event',
    saveEvent: 'Save Event',
    cancel: 'Cancel',
    deleteConfirm: 'Are you sure you want to delete this event?',
    copyShortcode: 'Copy',
    shortcodeCopied: 'Copied!',
    appearance: 'Appearance',
    language: 'Language',
    primaryColor: 'Primary Color',
    fontFamily: 'Font Family',
    shortcodeLabel: 'Plugin Shortcode',
    shortcodeDesc: 'Paste this shortcode anywhere on your site to display the calendar.',
    sun: 'Sun', mon: 'Mon', tue: 'Tue', wed: 'Wed', thu: 'Thu', fri: 'Fri', sat: 'Sat',
    // Table Headers
    iconColumn: 'Icon',
    titleColumn: 'Title',
    dateColumn: 'Date',
    typeColumn: 'Type',
    actionsColumn: 'Actions'
  },
  ar: {
    gregorian: 'ميلادي',
    hijri: 'هجري',
    events: 'الأحداث',
    noEvents: 'لا توجد أحداث مجدولة لهذا اليوم.',
    poweredBy: 'مدعوم من',
    frontend: 'التقويم (الواجهة)',
    admin: 'لوحة التحكم',
    settings: 'الإعدادات',
    eventsManager: 'إدارة الأحداث',
    addNew: 'إضافة حدث جديد',
    editEvent: 'تعديل الحدث',
    saveEvent: 'حفظ الحدث',
    cancel: 'إلغاء',
    deleteConfirm: 'هل أنت متأكد من حذف هذا الحدث؟',
    copyShortcode: 'نسخ',
    shortcodeCopied: 'تم النسخ!',
    appearance: 'المظهر',
    language: 'اللغة',
    primaryColor: 'اللون الرئيسي',
    fontFamily: 'نوع الخط',
    shortcodeLabel: 'الكود المختصر (Shortcode)',
    shortcodeDesc: 'الصق هذا الكود في أي مكان لعرض التقويم.',
    sun: 'أحد', mon: 'اثنين', tue: 'ثلاثاء', wed: 'أربعاء', thu: 'خميس', fri: 'جمعة', sat: 'سبت',
    // Table Headers
    iconColumn: 'الأيقونة',
    titleColumn: 'العنوان',
    dateColumn: 'التاريخ',
    typeColumn: 'النوع',
    actionsColumn: 'الإجراءات'
  }
};