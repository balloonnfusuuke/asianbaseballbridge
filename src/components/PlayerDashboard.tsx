import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  LogOut, 
  Bell, 
  FileText, 
  CheckCircle2, 
  Plane, 
  Clock, 
  AlertCircle,
  Briefcase,
  User,
  Download
} from "lucide-react";
import { LogisticsDetailModal } from './LogisticsDetailModal';
import { PlayerFindTeams } from './PlayerFindTeams';
import { usePlayerStore } from '@/store/usePlayerStore';

export function PlayerDashboard() {
  const { user, logout } = useAuth();
  const { t } = useLanguage();
  const { players, updatePlayer } = usePlayerStore();
  
  // Use live player data from store if available, fallback to user.playerData
  const player = players.find(p => p.id === user?.id) || user?.playerData;
  
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [detailType, setDetailType] = useState<"visa" | "flight">("visa");
  const [activeTab, setActiveTab] = useState<"status" | "findTeams">("status");
  const [isSigning, setIsSigning] = useState(false);

  if (!player) return null;

  const handleSignContract = async () => {
    if (!player) return;
    setIsSigning(true);
    try {
      await updatePlayer(player.id, {
        playerAgreed: true,
        status: 'Signed',
        stage: 'visa'
      });
    } catch (error) {
      console.error("Failed to sign contract:", error);
    } finally {
      setIsSigning(false);
    }
  };

  const handleOpenDetail = (type: "visa" | "flight") => {
    setDetailType(type);
    setDetailModalOpen(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'valid': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      case 'expired': return 'text-red-400 bg-red-500/10 border-red-500/20';
      case 'missing': return 'text-slate-400 bg-slate-500/10 border-slate-500/20';
      default: return 'text-slate-400 bg-slate-500/10 border-slate-500/20';
    }
  };

  return (
    <div className="min-h-screen bg-navy-950 text-slate-300 font-sans">
      {/* Header */}
      <header className="h-16 bg-navy-900/50 backdrop-blur-md border-b border-navy-800 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
            <User className="text-white w-5 h-5" />
          </div>
          <span className="font-bold text-white tracking-wider hidden sm:inline">{t.playerDashboard.portal}</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-white">{player.name}</p>
              <p className="text-xs text-slate-500">{player.team}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-800 overflow-hidden border border-navy-700">
              {player.img ? (
                <img src={player.img} alt={player.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-500 font-bold">
                  {player.name.charAt(0)}
                </div>
              )}
            </div>
          </div>
          <div className="h-8 w-px bg-navy-800 mx-2"></div>
          <button onClick={logout} className="text-slate-400 hover:text-white transition-colors">
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-4 lg:p-8 space-y-8">
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row gap-6 items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white mb-2">{t.playerDashboard.hello}, {player.name.split(' ')[0]}</h1>
            <p className="text-slate-400">{t.playerDashboard.updateMessage}</p>
          </div>
          <div className="flex gap-3">
            <Badge variant="outline" className="px-4 py-2 text-sm border-orange-500/50 text-orange-400 bg-orange-500/10">
              {t.playerDashboard.status}: {player.status}
            </Badge>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-navy-800">
          <button
            onClick={() => setActiveTab("status")}
            className={`px-6 py-3 text-sm font-medium transition-colors relative ${
              activeTab === "status" ? "text-orange-500" : "text-slate-400 hover:text-white"
            }`}
          >
            {t.playerDashboard.tabs.myStatus}
            {activeTab === "status" && (
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-orange-500" />
            )}
          </button>
          <button
            onClick={() => setActiveTab("findTeams")}
            className={`px-6 py-3 text-sm font-medium transition-colors relative ${
              activeTab === "findTeams" ? "text-orange-500" : "text-slate-400 hover:text-white"
            }`}
          >
            {t.playerDashboard.tabs.findTeams}
            {activeTab === "findTeams" && (
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-orange-500" />
            )}
          </button>
        </div>

        {activeTab === "status" ? (
          <>
            {/* Action Required Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Contract Offer */}
          <Card className="bg-navy-900 border-navy-800 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-orange-500"></div>
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg text-white flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-orange-500" />
                  {t.playerDashboard.contractOffer}
                </CardTitle>
                {player.playerAgreed ? (
                  <Badge className="bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30">{t.playerDashboard.accepted}</Badge>
                ) : (
                  <Badge className="bg-orange-500 text-white hover:bg-orange-600 animate-pulse">{t.playerDashboard.actionRequired}</Badge>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-slate-400">{t.playerDashboard.latestOffer}</p>
                  <p className="text-lg font-bold text-white">Tokyo Giants</p>
                </div>
                <div className="p-3 bg-navy-950 rounded-lg border border-navy-800">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs text-slate-500">{t.playerDashboard.annualSalary}</span>
                    <span className="font-mono text-white font-bold">¥50,000,000</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-500">{t.playerDashboard.duration}</span>
                    <span className="text-white">2 {t.playerDashboard.years}</span>
                  </div>
                </div>
                {!player.playerAgreed && (
                  <Button 
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white"
                    onClick={handleSignContract}
                    disabled={isSigning}
                  >
                    {isSigning ? "Signing..." : t.playerDashboard.reviewSign}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Visa Status */}
          <Card className="bg-navy-900 border-navy-800">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-400" />
                {t.playerDashboard.visaStatus}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="font-medium text-white">{t.playerDashboard.inProgress}</p>
                    <p className="text-xs text-slate-500">{t.playerDashboard.estimated}: 2 {t.playerDashboard.weeks}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-xs text-slate-400 uppercase font-bold">{t.playerDashboard.requiredDocs}</p>
                  {player.documents.slice(0, 2).map((doc, i) => (
                    <div key={i} className="flex justify-between items-center text-sm">
                      <span className="text-slate-300">{doc.type === 'passport' ? t.playerDashboard.documents.passport : t.playerDashboard.documents.applicationForm}</span>
                      <Badge variant="outline" className={getStatusColor(doc.status)}>
                        {doc.status}
                      </Badge>
                    </div>
                  ))}
                </div>
                <Button 
                  variant="outline" 
                  className="w-full border-navy-700 text-slate-300 hover:text-white hover:bg-navy-800"
                  onClick={() => handleOpenDetail('visa')}
                >
                  {t.playerDashboard.manageDocs}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Travel Logistics */}
          <Card className="bg-navy-900 border-navy-800">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg text-white flex items-center gap-2">
                <Plane className="w-5 h-5 text-purple-400" />
                {t.playerDashboard.travel}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {player.stage === 'flight' || player.stage === 'arrival' ? (
                  <>
                    <div className="p-3 bg-navy-950 rounded-lg border border-navy-800 flex justify-between items-center">
                      <div>
                        <p className="text-xs text-slate-500">{t.playerDashboard.flightTo} Tokyo</p>
                        <p className="text-white font-bold">JL 034</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-slate-500">Nov 15</p>
                        <p className="text-white font-bold">22:05</p>
                      </div>
                    </div>
                    <Button 
                      variant="outline" 
                      className="w-full border-navy-700 text-slate-300 hover:text-white hover:bg-navy-800"
                      onClick={() => handleOpenDetail('flight')}
                    >
                      {t.playerDashboard.viewItinerary}
                    </Button>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center h-32 text-center">
                    <Plane className="w-8 h-8 text-navy-700 mb-2" />
                    <p className="text-slate-500 text-sm">
                      {t.playerDashboard.flightBookingMsg.split('。')[0]}<br/>
                      {t.playerDashboard.flightBookingMsg.split('。')[1]}
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Timeline */}
        <Card className="bg-navy-900 border-navy-800">
          <CardHeader>
            <CardTitle className="text-white">{t.playerDashboard.timeline}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative border-l-2 border-navy-800 ml-3 space-y-8 py-2">
              {player.schedule.map((event, i) => (
                <div key={i} className="relative pl-8">
                  <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full border-2 ${
                    event.status === 'completed' ? 'bg-emerald-500 border-emerald-500' :
                    event.status === 'upcoming' ? 'bg-orange-500 border-orange-500' : 
                    'bg-navy-900 border-navy-600'
                  }`}></div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h4 className={`font-medium ${event.status === 'completed' ? 'text-slate-400 line-through' : 'text-white'}`}>
                        {event.title}
                      </h4>
                      <p className="text-xs text-slate-500">{event.status === 'completed' ? t.playerDashboard.completed : t.playerDashboard.upcoming}</p>
                    </div>
                    <span className="text-sm font-mono text-slate-400 bg-navy-950 px-2 py-1 rounded border border-navy-800 w-fit">
                      {event.date}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
          </>
        ) : (
          <PlayerFindTeams />
        )}
      </main>

      {detailModalOpen && (
        <LogisticsDetailModal
          isOpen={detailModalOpen}
          onClose={() => setDetailModalOpen(false)}
          type={detailType}
          player={player}
        />
      )}
    </div>
  );
}
