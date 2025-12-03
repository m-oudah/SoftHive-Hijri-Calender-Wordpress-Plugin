// Using Intl.DateTimeFormat for native locale support without heavy libraries

export const formatHijriDate = (date: Date, locale: string = 'en'): string => {
  // Map common 'ar' to specific islamic locale if needed, though 'ar-SA' usually handles it well
  const loc = locale === 'ar' ? 'ar-SA' : 'en-u-ca-islamic-umalqura';
  return new Intl.DateTimeFormat(loc, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    calendar: 'islamic-umalqura'
  }).format(date);
};

export const getHijriParts = (date: Date, locale: string = 'en') => {
  const loc = locale === 'ar' ? 'ar-SA' : 'en-u-ca-islamic-umalqura';
  const parts = new Intl.DateTimeFormat(loc, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    calendar: 'islamic-umalqura'
  }).formatToParts(date);
  
  return {
    day: parts.find(p => p.type === 'day')?.value || '',
    month: parts.find(p => p.type === 'month')?.value || '',
    year: parts.find(p => p.type === 'year')?.value || '',
  };
};

export const formatGregorianDate = (date: Date, locale: string = 'en'): string => {
  const loc = locale === 'ar' ? 'ar-EG' : 'en-GB';
  return new Intl.DateTimeFormat(loc, {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(date);
};

export const getDaysInMonth = (year: number, month: number): Date[] => {
  const date = new Date(year, month, 1);
  const days: Date[] = [];
  while (date.getMonth() === month) {
    days.push(new Date(date));
    date.setDate(date.getDate() + 1);
  }
  return days;
};

export const getMonthName = (date: Date, locale: string = 'en'): string => {
  const loc = locale === 'ar' ? 'ar-EG' : 'en-US';
  return date.toLocaleString(loc, { month: 'long', year: 'numeric' });
};
