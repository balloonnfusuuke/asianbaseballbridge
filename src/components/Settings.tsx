import React, { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Globe, 
  Bell, 
  MapPin, 
  Shield, 
  User, 
  Save,
  Moon,
  Sun
} from "lucide-react";

export function Settings() {
  const { t, language, setLanguage } = useLanguage();
  const [currency, setCurrency] = useState('JPY');
  const [theme, setTheme] = useState('dark');
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    reports: true,
    contract: true
  });
  const [scouting, setScouting] = useState({
    minRating: 'A',
    autoReport: true,
    regions: {
      japan: true,
      korea: true,
      taiwan: true,
      thailand: false
    }
  });

  const handleSave = () => {
    // Mock save functionality
    alert(t.settings.messages.saveSuccess);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">{t.settings.title}</h1>
        <Button onClick={handleSave} className="bg-orange-500 hover:bg-orange-600 text-white">
          <Save className="w-4 h-4 mr-2" />
          {t.settings.save}
        </Button>
      </div>

      {/* General Settings */}
      <Card className="bg-navy-900 border-navy-800">
        <CardHeader className="border-b border-navy-800 pb-4">
          <CardTitle className="text-lg text-white flex items-center gap-2">
            <Globe className="w-5 h-5 text-blue-400" />
            {t.settings.general.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-400">{t.settings.general.language}</label>
              <div className="flex gap-2">
                <Button 
                  variant={language === 'en' ? 'default' : 'outline'}
                  className={language === 'en' ? 'bg-orange-500 hover:bg-orange-600' : 'border-navy-700 text-slate-400'}
                  onClick={() => setLanguage('en')}
                >
                  English
                </Button>
                <Button 
                  variant={language === 'ja' ? 'default' : 'outline'}
                  className={language === 'ja' ? 'bg-orange-500 hover:bg-orange-600' : 'border-navy-700 text-slate-400'}
                  onClick={() => setLanguage('ja')}
                >
                  日本語
                </Button>
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-400">{t.settings.general.currency}</label>
              <select 
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full bg-navy-950 border border-navy-700 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:border-orange-500"
              >
                <option value="JPY">JPY (¥)</option>
                <option value="USD">USD ($)</option>
                <option value="KRW">KRW (₩)</option>
                <option value="TWD">TWD (NT$)</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-400">{t.settings.general.theme}</label>
              <div className="flex gap-2 bg-navy-950 p-1 rounded-lg border border-navy-800 w-fit">
                <button
                  onClick={() => setTheme('light')}
                  className={`p-2 rounded-md transition-colors ${theme === 'light' ? 'bg-white text-navy-900' : 'text-slate-400 hover:text-white'}`}
                >
                  <Sun className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setTheme('dark')}
                  className={`p-2 rounded-md transition-colors ${theme === 'dark' ? 'bg-navy-800 text-white' : 'text-slate-400 hover:text-white'}`}
                >
                  <Moon className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Scouting Preferences */}
      <Card className="bg-navy-900 border-navy-800">
        <CardHeader className="border-b border-navy-800 pb-4">
          <CardTitle className="text-lg text-white flex items-center gap-2">
            <MapPin className="w-5 h-5 text-emerald-400" />
            {t.settings.scouting.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
          <div className="space-y-3">
            <label className="text-sm font-medium text-slate-400">{t.settings.scouting.regions}</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(scouting.regions).map(([region, checked]) => (
                <label key={region} className="flex items-center gap-2 cursor-pointer group">
                  <input 
                    type="checkbox" 
                    checked={checked}
                    onChange={() => setScouting({...scouting, regions: {...scouting.regions, [region]: !checked}})}
                    className="w-4 h-4 rounded border-navy-600 bg-navy-950 text-orange-500 focus:ring-orange-500 focus:ring-offset-navy-900"
                  />
                  <span className="text-sm text-slate-300 group-hover:text-white capitalize">{region}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-400">{t.settings.scouting.minRating}</label>
              <select 
                value={scouting.minRating}
                onChange={(e) => setScouting({...scouting, minRating: e.target.value})}
                className="w-full bg-navy-950 border border-navy-700 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:border-orange-500"
              >
                <option value="S">S (Elite)</option>
                <option value="A">A (Excellent)</option>
                <option value="B">B (Good)</option>
                <option value="C">C (Average)</option>
              </select>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-navy-950 rounded-lg border border-navy-800">
              <div>
                <p className="text-sm font-medium text-white">{t.settings.scouting.autoReport}</p>
                <p className="text-xs text-slate-500">{t.settings.scouting.autoReportDesc}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  className="sr-only peer"
                  checked={scouting.autoReport}
                  onChange={() => setScouting({...scouting, autoReport: !scouting.autoReport})}
                />
                <div className="w-11 h-6 bg-navy-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-500/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500"></div>
              </label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card className="bg-navy-900 border-navy-800">
        <CardHeader className="border-b border-navy-800 pb-4">
          <CardTitle className="text-lg text-white flex items-center gap-2">
            <Bell className="w-5 h-5 text-yellow-400" />
            {t.settings.notifications.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 pt-6">
          <div className="flex items-center justify-between p-3 hover:bg-navy-800/30 rounded-lg transition-colors">
            <span className="text-sm text-slate-300">{t.settings.notifications.email}</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="sr-only peer"
                checked={notifications.email}
                onChange={() => setNotifications({...notifications, email: !notifications.email})}
              />
              <div className="w-9 h-5 bg-navy-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-orange-500"></div>
            </label>
          </div>
          <div className="flex items-center justify-between p-3 hover:bg-navy-800/30 rounded-lg transition-colors">
            <span className="text-sm text-slate-300">{t.settings.notifications.push}</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="sr-only peer"
                checked={notifications.push}
                onChange={() => setNotifications({...notifications, push: !notifications.push})}
              />
              <div className="w-9 h-5 bg-navy-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-orange-500"></div>
            </label>
          </div>
          <div className="flex items-center justify-between p-3 hover:bg-navy-800/30 rounded-lg transition-colors">
            <span className="text-sm text-slate-300">{t.settings.notifications.reports}</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="sr-only peer"
                checked={notifications.reports}
                onChange={() => setNotifications({...notifications, reports: !notifications.reports})}
              />
              <div className="w-9 h-5 bg-navy-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-orange-500"></div>
            </label>
          </div>
        </CardContent>
      </Card>

      {/* Account */}
      <Card className="bg-navy-900 border-navy-800">
        <CardHeader className="border-b border-navy-800 pb-4">
          <CardTitle className="text-lg text-white flex items-center gap-2">
            <User className="w-5 h-5 text-purple-400" />
            {t.settings.account.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-400">{t.settings.account.name}</label>
              <input 
                type="text" 
                defaultValue="John Doe"
                className="w-full bg-navy-950 border border-navy-700 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:border-orange-500"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-400">{t.settings.account.email}</label>
              <input 
                type="email" 
                defaultValue="john.doe@example.com"
                className="w-full bg-navy-950 border border-navy-700 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:border-orange-500"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-400">{t.settings.account.team}</label>
              <input 
                type="text" 
                defaultValue="Tokyo Giants"
                className="w-full bg-navy-950 border border-navy-700 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:border-orange-500"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-400">{t.settings.account.role}</label>
              <input 
                type="text" 
                defaultValue={t.sidebar.role}
                disabled
                className="w-full bg-navy-950/50 border border-navy-800 rounded-md px-3 py-2 text-sm text-slate-500 cursor-not-allowed"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
