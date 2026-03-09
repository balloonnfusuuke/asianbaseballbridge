import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Search, Filter, ChevronRight, MapPin } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { PlayerDetailModal } from "./PlayerDetailModal";
import { usePlayerStore } from "@/store/usePlayerStore";

interface PlayersListProps {
  onSelectPlayer: (playerId: string) => void;
}

export function PlayersList({ onSelectPlayer }: PlayersListProps) {
  const { t } = useLanguage();
  const { players } = usePlayerStore();
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedPlayer, setSelectedPlayer] = useState<any>(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handlePlayerClick = (player: any) => {
    setSelectedPlayer(player);
    setIsProfileOpen(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Negotiating": return "default"; // Orange
      case "Signed": return "success"; // Emerald
      case "Rejected": return "destructive"; // Red
      default: return "secondary"; // Navy
    }
  };

  const filteredPlayers = players.filter(player => {
    const matchesSearch = player.name.toLowerCase().includes(search.toLowerCase()) || 
                          player.country.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" || 
                          (filter === "pitchers" && player.position.includes("Pitcher")) ||
                          (filter === "hitters" && !player.position.includes("Pitcher"));
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <h2 className="text-2xl font-bold text-white">{t.playersList.title}</h2>
        
        <div className="flex gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder={t.header.search}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-navy-900 border border-navy-700 rounded-lg pl-10 pr-4 py-2 text-sm text-slate-200 focus:outline-none focus:border-orange-500 transition-colors"
            />
          </div>
          <Button variant="outline" className="shrink-0">
            <Filter className="w-4 h-4 mr-2" />
            {t.playersList.filters.filter}
          </Button>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        <Button 
          variant={filter === "all" ? "default" : "outline"} 
          size="sm" 
          onClick={() => setFilter("all")}
        >
          {t.playersList.filters.all}
        </Button>
        <Button 
          variant={filter === "pitchers" ? "default" : "outline"} 
          size="sm" 
          onClick={() => setFilter("pitchers")}
        >
          {t.playersList.filters.pitchers}
        </Button>
        <Button 
          variant={filter === "hitters" ? "default" : "outline"} 
          size="sm" 
          onClick={() => setFilter("hitters")}
        >
          {t.playersList.filters.hitters}
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filteredPlayers.map((player) => (
          <Card 
            key={player.id} 
            className="border-navy-800 bg-navy-900/50 hover:bg-navy-800/50 transition-colors cursor-pointer group"
            onClick={() => handlePlayerClick(player)}
          >
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-slate-800 overflow-hidden border border-navy-700 shrink-0">
                <img 
                  src={player.img} 
                  alt={player.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="flex-1 min-w-0 grid grid-cols-1 sm:grid-cols-4 gap-4 items-center">
                <div className="sm:col-span-1">
                  <h3 className="font-bold text-white truncate">{player.name}</h3>
                  <div className="flex items-center gap-1 text-xs text-slate-400">
                    <MapPin className="w-3 h-3" />
                    {player.country}
                  </div>
                </div>
                
                <div className="flex items-center gap-4 text-sm text-slate-300">
                  <div className="flex flex-col">
                    <span className="text-xs text-slate-500">{t.playersList.columns.position}</span>
                    <span className="font-mono">{player.position}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs text-slate-500">{t.playersList.columns.age}</span>
                    <span className="font-mono">{player.age}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs text-slate-500">{t.playersList.columns.rating}</span>
                    <span className={`font-bold ${player.rating?.startsWith('A') || player.rating === 'S' || player.rating === 'S+' ? 'text-orange-400' : 'text-slate-400'}`}>
                      {player.rating}
                    </span>
                  </div>
                </div>

                <div className="sm:col-span-1 flex justify-start sm:justify-end">
                  <Badge variant={getStatusColor(player.status) as any}>
                    {player.status}
                  </Badge>
                </div>
              </div>

              <ChevronRight className="w-5 h-5 text-slate-600 group-hover:text-orange-500 transition-colors" />
            </CardContent>
          </Card>
        ))}
      </div>

      {isProfileOpen && selectedPlayer && (
        <PlayerDetailModal
          isOpen={isProfileOpen}
          onClose={() => setIsProfileOpen(false)}
          player={selectedPlayer}
        />
      )}
    </div>
  );
}
