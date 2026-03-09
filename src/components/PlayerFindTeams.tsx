import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, DollarSign, Users, Send, CheckCircle2 } from "lucide-react";
import { useLanguage } from '@/contexts/LanguageContext';

const MOCK_TEAMS = [
  {
    id: 't1',
    name: 'Tokyo Giants',
    league: 'NPB',
    location: 'Tokyo, Japan',
    needs: ['Starting Pitcher', 'Power Hitter'],
    avgSalary: '¥50M - ¥100M',
    logo: 'T'
  },
  {
    id: 't2',
    name: 'Osaka Tigers',
    league: 'NPB',
    location: 'Osaka, Japan',
    needs: ['Relief Pitcher', 'Shortstop'],
    avgSalary: '¥40M - ¥80M',
    logo: 'O'
  },
  {
    id: 't3',
    name: 'Seoul Dinos',
    league: 'KBO',
    location: 'Seoul, South Korea',
    needs: ['Outfielder', 'Catcher'],
    avgSalary: '₩300M - ₩600M',
    logo: 'S'
  },
  {
    id: 't4',
    name: 'Taipei Brothers',
    league: 'CPBL',
    location: 'Taipei, Taiwan',
    needs: ['Starting Pitcher', 'Utility Infielder'],
    avgSalary: 'NT$2M - NT$5M',
    logo: 'B'
  }
];

export function PlayerFindTeams() {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [sentOffers, setSentOffers] = useState<string[]>([]);

  const handleSendOffer = (teamId: string) => {
    setSentOffers(prev => [...prev, teamId]);
    // In a real app, this would send an API request
  };

  const filteredTeams = MOCK_TEAMS.filter(team => 
    team.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    team.league.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">{t.playerDashboard.findTeams.title}</h2>
          <p className="text-slate-400">{t.playerDashboard.findTeams.description}</p>
        </div>
        
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input 
            type="text" 
            placeholder={t.playerDashboard.findTeams.searchPlaceholder}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-navy-900 border border-navy-700 rounded-full pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-orange-500 transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTeams.map((team) => (
          <Card key={team.id} className="bg-navy-900 border-navy-800 hover:border-navy-700 transition-colors">
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-navy-950 border border-navy-800 flex items-center justify-center text-xl font-bold text-slate-300">
                    {team.logo}
                  </div>
                  <div>
                    <CardTitle className="text-lg text-white">{team.name}</CardTitle>
                    <div className="flex items-center gap-1 text-slate-400 mt-1 text-sm">
                      <Badge variant="outline" className="bg-navy-950 text-xs py-0 px-1.5 border-navy-700">
                        {team.league}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <MapPin className="w-4 h-4 text-slate-500" />
                  <span>{team.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <DollarSign className="w-4 h-4 text-slate-500" />
                  <span>{team.avgSalary}</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-slate-400">
                  <Users className="w-4 h-4 text-slate-500 mt-0.5" />
                  <div className="flex flex-wrap gap-1">
                    {team.needs.map((need, i) => (
                      <div key={i}>
                        <Badge variant="secondary" className="bg-navy-950 text-slate-300 hover:bg-navy-800 text-[10px] px-1.5 py-0">
                          {need}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <Button 
                className={`w-full ${
                  sentOffers.includes(team.id) 
                    ? 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30' 
                    : 'bg-orange-500 hover:bg-orange-600 text-white'
                }`}
                onClick={() => handleSendOffer(team.id)}
                disabled={sentOffers.includes(team.id)}
              >
                {sentOffers.includes(team.id) ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    {t.playerDashboard.findTeams.offerSent}
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    {t.playerDashboard.findTeams.sendOffer}
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
