import React from 'react';

export type CalendarType = 'hijri' | 'gregorian';
export type Language = 'en' | 'ar';

export interface PluginSettings {
  primaryColor: string;
  fontFamily: string;
  language: Language;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string; // ISO 8601 YYYY-MM-DD
  type: CalendarType;
  isHoliday: boolean;
  icon: string; // Key for the icon map
  description: string;
}

export type IconKey = 
  | 'crescent' 
  | 'mosque' 
  | 'kaaba' 
  | 'sheep' 
  | 'lantern' 
  | 'quran' 
  | 'fireworks' 
  | 'info';

export interface IconDefinition {
  key: IconKey;
  label: string;
  component: React.FC<{ className?: string }>;
}