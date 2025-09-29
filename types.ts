export type Language = 'ar' | 'en';

export interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string, section?: string) => string;
}
