
import React, { createContext, useState, useContext, useEffect } from 'react';
const translations = {"fa":{ "sidebar": {"dashboard":"داشبورد","reports":"گزارش‌ها","profile":"پروفایل","adminPanel":"پنل مدیریت"}, "dashboard":{"greeting":"سلام، {{name}}!","caloriesConsumed":"کالری مصرفی","caloriesGoal":"هدف کالری","waterIntake":"مصرف آب","todayProgress":"پیشرفت امروز"}}, "en": {"sidebar":{"dashboard":"Dashboard","reports":"Reports","profile":"Profile","adminPanel":"Admin Panel"}, "dashboard":{"greeting":"Hello, {{name}}!","caloriesConsumed":"Calories Consumed","caloriesGoal":"Calories Goal","waterIntake":"Water Intake","todayProgress":"Today's Progress"}} };
const LanguageContext = createContext();
export const LanguageProvider = ({ children }) => {
  const [locale, setLocale] = useState('fa');
  useEffect(() => { document.documentElement.lang = locale; document.documentElement.dir = (locale === 'fa' || locale === 'ar') ? 'rtl' : 'ltr'; }, [locale]);
  const t = (key, params = {}) => { const keys = key.split('.'); let result = translations[locale]; for (const k of keys) { result = result ? result[k] : key; } if (typeof result === 'string') { Object.keys(params).forEach(p => { const regex = new RegExp(`{{${p}}}`, 'g'); result = result.replace(regex, params[p]); }); } return result; };
  return <LanguageContext.Provider value={{ locale, setLocale, t }}>{children}</LanguageContext.Provider>;
};
export const useLanguage = () => useContext(LanguageContext);
