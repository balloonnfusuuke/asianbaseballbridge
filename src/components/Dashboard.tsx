import React, { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Users, 
  Briefcase, 
  UserCheck, 
  Star, 
  TrendingUp, 
  Activity, 
  FileText, 
  Clock,
  ChevronRight,
  MapPin
} from "lucide-react";
import { usePlayerStore } from '@/store/usePlayerStore';
import { PlayerDetailModal } from './PlayerDetailModal';
import { Player } from '@/types/player';

export function Dashboard() {
  const { t } = useLanguage();
  const { players } = usePlayerStore();
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  // Stats calculations
  const totalPlayers = players.length;
  const negotiatingCount = players.filter(p => p.status === 'Negotiating' || p.stage === 'negotiation').length;
  const signedCount = players.filter(p => p.status === 'Signed' || (p.teamAgreed && p.playerAgreed)).length;
  const watchlistCount = players.filter(p => p.rating && (p.rating.startsWith('S') || p.rating.startsWith('A'))).length;

  // Top Prospects (S or A rating)
  const topProspects = players.filter(p => p.rating && (p.rating.startsWith('S') || p.rating.startsWith('A'))).slice(0, 3);

  // Active Negotiations
  const activeNegotiations = players.filter(p => p.status === 'Negotiating' || p.stage === 'negotiation').slice(0, 5);

  // Mock Recent Activity
  const recentActivity = [
    { type: 'report', player: players[1] || { name: 'Unknown' }, date: '2h ago' },
    { type: 'offer', player: players[0] || { name: 'Unknown' }, date: '5h ago' },
    { type: 'visa', player: players[2] || { name: 'Unknown' }, date: '1d ago' },
    { type: 'signed', player: players[3] || { name: 'Unknown' }, date: '2d ago' },
  ];

  const handlePlayerClick = (player: Player) => {
    setSelectedPlayer(player);
    setIsDetailOpen(true);
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'report': return <FileText className="w-4 h-4 text-blue-400" />;
      case 'offer': return <Briefcase className="w-4 h-4 text-orange-400" />;
      case 'visa': return <FileText className="w-4 h-4 text-yellow-400" />;
      case 'signed': return <UserCheck className="w-4 h-4 text-emerald-400" />;
      default: return <Activity className="w-4 h-4 text-slate-400" />;
    }
  };

  const getActivityText = (type: string) => {
    switch (type) {
      case 'report': return t.dashboard.activity.newReport;
      case 'offer': return t.dashboard.activity.offerSent;
      case 'visa': return t.dashboard.activity.visaUpdate;
      case 'signed': return t.dashboard.activity.signed;
      default: return "Activity:";
    }
  };

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-navy-900/50 border-navy-800">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400 font-medium">{t.dashboard.stats.totalPlayers}</p>
              <p className="text-2xl font-bold text-white">{totalPlayers}</p>
            </div>
            <div className="p-3 rounded-lg bg-blue-500/10 text-blue-400">
              <Users className="w-6 h-6" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-navy-900/50 border-navy-800">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400 font-medium">{t.dashboard.stats.negotiating}</p>
              <p className="text-2xl font-bold text-white">{negotiatingCount}</p>
            </div>
            <div className="p-3 rounded-lg bg-orange-500/10 text-orange-400">
              <Briefcase className="w-6 h-6" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-navy-900/50 border-navy-800">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400 font-medium">{t.dashboard.stats.signed}</p>
              <p className="text-2xl font-bold text-white">{signedCount}</p>
            </div>
            <div className="p-3 rounded-lg bg-emerald-500/10 text-emerald-400">
              <UserCheck className="w-6 h-6" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-navy-900/50 border-navy-800">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400 font-medium">{t.dashboard.stats.watchlist}</p>
              <p className="text-2xl font-bold text-white">{watchlistCount}</p>
            </div>
            <div className="p-3 rounded-lg bg-purple-500/10 text-purple-400">
              <Star className="w-6 h-6" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Prospects */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-orange-500" />
              {t.dashboard.sections.topProspects}
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {topProspects.map(player => (
              <Card 
                key={player.id} 
                className="bg-navy-900 border-navy-800 hover:border-orange-500/50 transition-all cursor-pointer group overflow-hidden"
                onClick={() => handlePlayerClick(player)}
              >
                <div className="h-32 bg-slate-800 relative">
                  {player.img && (
                    <img 
                      src={player.img} 
                      alt={player.name} 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                      referrerPolicy="no-referrer"
                    />
                  )}
                  <div className="absolute top-0 right-0 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-bl-lg">
                    Rating: {player.rating}
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy-900 to-transparent p-3">
                    <h3 className="text-white font-bold truncate">{player.name}</h3>
                    <p className="text-xs text-slate-300">{player.position} • {player.team}</p>
                  </div>
                </div>
                <CardContent className="p-4 space-y-3">
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-xs text-slate-500 block">{t.player.age}</span>
                      <span className="text-slate-200">{player.age}</span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">{t.playersList.columns.country}</span>
                      <span className="text-slate-200">{player.country}</span>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-navy-800 flex justify-between items-center">
                    <Badge variant="outline" className="border-slate-700 text-slate-400 text-xs">
                      {player.status}
                    </Badge>
                    <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-orange-500 transition-colors" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Active Negotiations Table */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-blue-400" />
              {t.dashboard.sections.negotiations}
            </h2>
            <Card className="bg-navy-900 border-navy-800">
              <CardContent className="p-0">
                <table className="w-full text-left text-sm">
                  <thead className="bg-navy-950 text-slate-400">
                    <tr>
                      <th className="px-4 py-3 font-medium">{t.playersList.columns.name}</th>
                      <th className="px-4 py-3 font-medium">{t.playersList.columns.team}</th>
                      <th className="px-4 py-3 font-medium">{t.management.columns.stage}</th>
                      <th className="px-4 py-3 font-medium text-right">{t.playersList.columns.action}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-navy-800">
                    {activeNegotiations.map(player => (
                      <tr key={player.id} className="hover:bg-navy-800/50 transition-colors">
                        <td className="px-4 py-3 font-medium text-white">{player.name}</td>
                        <td className="px-4 py-3 text-slate-400">{player.team}</td>
                        <td className="px-4 py-3">
                          <Badge variant="secondary" className="bg-orange-500/10 text-orange-400 hover:bg-orange-500/20 border-orange-500/20">
                            {player.stage ? t.management.stages[player.stage as keyof typeof t.management.stages] : 'Negotiating'}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="h-8 w-8 p-0 text-slate-400 hover:text-white"
                            onClick={() => handlePlayerClick(player)}
                          >
                            <ChevronRight className="w-4 h-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Sidebar: Recent Activity */}
        <div className="space-y-6">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-400" />
            {t.dashboard.sections.recentActivity}
          </h2>
          <Card className="bg-navy-900 border-navy-800 h-full">
            <CardContent className="p-0">
              <div className="divide-y divide-navy-800">
                {recentActivity.map((item, i) => (
                  <div key={i} className="p-4 hover:bg-navy-800/30 transition-colors flex gap-3">
                    <div className="mt-1">
                      {getActivityIcon(item.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-slate-300">
                        {getActivityText(item.type)} <span className="font-bold text-white">{item.player.name}</span>
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <Clock className="w-3 h-3 text-slate-500" />
                        <span className="text-xs text-slate-500">{item.date}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t border-navy-800 text-center">
                <Button variant="link" className="text-slate-400 hover:text-white text-sm">
                  {t.dashboard.activity.viewAll}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {selectedPlayer && (
        <PlayerDetailModal 
          isOpen={isDetailOpen} 
          onClose={() => setIsDetailOpen(false)} 
          player={selectedPlayer} 
        />
      )}
    </div>
  );
}
