import { useState, useEffect } from "react";
import { Routes, Route, Link, useLocation, useNavigate } from "react-router-dom";
import { 
  LayoutDashboard, 
  Users, 
  Settings as SettingsIcon, 
  Bell, 
  Search, 
  Menu,
  Trophy,
  TrendingUp,
  MapPin,
  Globe,
  Briefcase,
  LogOut
} from "lucide-react";
import { Toaster } from 'sonner';
import { Dashboard } from "@/components/Dashboard";
import { Settings } from "@/components/Settings";
import { TeamManagement } from "@/components/TeamManagement";
import { LanguageProvider, useLanguage } from "@/contexts/LanguageContext";
import { PlayersList } from "@/components/PlayersList";
import { AnalyticsDashboard } from "@/components/AnalyticsDashboard";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { Login } from "@/components/Login";
import { PlayerDashboard } from "@/components/PlayerDashboard";
import { usePlayerStore } from "@/store/usePlayerStore";

function TeamApp() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { language, setLanguage, t } = useLanguage();
  const { user, logout } = useAuth();
  const { fetchPlayers, players, seedMockData } = usePlayerStore();

  useEffect(() => {
    const initData = async () => {
      await fetchPlayers();
      // If no players exist, seed with mock data for demonstration
      if (usePlayerStore.getState().players.length === 0) {
        await seedMockData();
      }
    };
    initData();
  }, [fetchPlayers, seedMockData]);

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ja' : 'en');
  };

  const handlePlayerSelect = (playerId: string) => {
    navigate("/players");
  };

  const navItems = [
    { path: "/", icon: LayoutDashboard, label: t.sidebar.dashboard },
    { path: "/players", icon: Users, label: t.sidebar.players },
    { path: "/management", icon: Briefcase, label: t.management.title },
    { path: "/analytics", icon: TrendingUp, label: t.sidebar.analytics },
    { path: "/settings", icon: SettingsIcon, label: t.sidebar.settings },
  ];

  return (
    <div className="min-h-screen bg-navy-950 text-slate-300 flex font-sans selection:bg-orange-500/30">
      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 bg-navy-900 border-r border-navy-800 transform transition-transform duration-200 ease-in-out
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}>
        <div className="h-16 flex items-center px-6 border-b border-navy-800">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center mr-3">
            <Trophy className="text-white w-5 h-5" />
          </div>
          <span className="font-bold text-white tracking-wider">ABBS</span>
        </div>
        
        <nav className="p-4 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link 
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  isActive 
                    ? "text-white bg-navy-800 border border-navy-700" 
                    : "text-slate-400 hover:text-white hover:bg-navy-800"
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? "text-orange-500" : ""}`} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="absolute bottom-0 w-full p-4 border-t border-navy-800">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center">
              <span className="font-bold text-white">JD</span>
            </div>
            <div>
              <p className="text-sm font-medium text-white">{user?.name}</p>
              <p className="text-xs text-slate-500">{t.sidebar.role}</p>
            </div>
          </div>
          <button 
            onClick={logout}
            className="w-full flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
          >
            <LogOut className="w-4 h-4" />
            {t.sidebar.signOut}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-navy-900/50 backdrop-blur-md border-b border-navy-800 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 text-slate-400 hover:text-white"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input 
                type="text" 
                placeholder={t.header.search}
                className="bg-navy-950 border border-navy-700 rounded-full pl-10 pr-4 py-1.5 text-sm text-slate-200 focus:outline-none focus:border-orange-500 w-64 transition-colors"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-navy-800 text-slate-300 hover:text-white hover:bg-navy-700 transition-colors border border-navy-700"
            >
              <Globe className="w-4 h-4" />
              <span className="text-xs font-medium uppercase">{language}</span>
            </button>
            <button className="relative p-2 text-slate-400 hover:text-white">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-orange-500 rounded-full border-2 border-navy-900"></span>
            </button>
          </div>
        </header>

        {/* Dynamic Content */}
        <div className="flex-1 overflow-auto p-4 lg:p-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/players" element={<PlayersList onSelectPlayer={handlePlayerSelect} />} />
            <Route path="/management" element={<TeamManagement />} />
            <Route path="/analytics" element={<AnalyticsDashboard />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

function AppContent() {
  const { user } = useAuth();

  if (!user) {
    return <Login />;
  }

  if (user.role === 'player') {
    return <PlayerDashboard />;
  }

  return <TeamApp />;
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <AppContent />
        <Toaster theme="dark" position="top-right" />
      </AuthProvider>
    </LanguageProvider>
  );
}
