
import React from 'react';
import { useLanguage } from './LanguageContext';
export default function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();
  const languages = [ { code: 'fa', name: 'FA' }, { code: 'en', name: 'EN' }, { code: 'ar', name: 'AR' } ];
  return (<div style={{display:'flex',gap:6}}>{languages.map((lang) => (<button key={lang.code} onClick={() => setLocale(lang.code)} style={{padding:6,borderRadius:8,background: locale===lang.code ? '#eef2ff' : 'transparent'}}>{lang.name}</button>))}</div>);
}
