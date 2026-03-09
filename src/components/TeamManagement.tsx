import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  Plane, 
  FileText, 
  UserCheck, 
  Plus, 
  MoreHorizontal,
  ChevronRight,
  Briefcase,
  GripVertical
} from "lucide-react";
import { toast } from "sonner";
import { DragDropContext, Droppable, Draggable, DropResult } from "@hello-pangea/dnd";
import { AddPlayerForm } from "./AddPlayerForm";
import { LogisticsDetailModal } from "./LogisticsDetailModal";
import { PlayerDetailModal } from "./PlayerDetailModal";
import { usePlayerStore } from "@/store/usePlayerStore";

export function TeamManagement() {
  const { t } = useLanguage();
  const { players, addPlayer, updatePlayer } = usePlayerStore();
  const pipelinePlayers = players.filter(p => p.stage); // Only players with a stage
  const [isAddPlayerOpen, setIsAddPlayerOpen] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState<any>(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [playerProfileOpen, setPlayerProfileOpen] = useState(false);
  const [detailType, setDetailType] = useState<"visa" | "flight">("visa");

  const getStageIcon = (stage: string) => {
    switch (stage) {
      case "scout": return <Briefcase className="w-4 h-4" />;
      case "negotiation": return <UserCheck className="w-4 h-4" />;
      case "visa": return <FileText className="w-4 h-4" />;
      case "flight": return <Plane className="w-4 h-4" />;
      case "arrival": return <UserCheck className="w-4 h-4" />;
      default: return <UserCheck className="w-4 h-4" />;
    }
  };

  const getStageColor = (stage: string) => {
    switch (stage) {
      case "scout": return "bg-blue-500/20 text-blue-400 border-blue-500/50";
      case "negotiation": return "bg-orange-500/20 text-orange-400 border-orange-500/50";
      case "visa": return "bg-yellow-500/20 text-yellow-400 border-yellow-500/50";
      case "flight": return "bg-purple-500/20 text-purple-400 border-purple-500/50";
      case "arrival": return "bg-emerald-500/20 text-emerald-400 border-emerald-500/50";
      default: return "bg-slate-500/20 text-slate-400 border-slate-500/50";
    }
  };

  const handleOpenDetail = (player: any, type: "visa" | "flight") => {
    setSelectedPlayer(player);
    setDetailType(type);
    setDetailModalOpen(true);
  };

  const handleOpenProfile = (player: any) => {
    setSelectedPlayer(player);
    setPlayerProfileOpen(true);
  };

  const onDragEnd = async (result: DropResult) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    const newStage = destination.droppableId;
    
    try {
      await updatePlayer(draggableId, { stage: newStage });
      toast.success(`${t.management.messages.movedTo} ${t.management.stages[newStage as keyof typeof t.management.stages]}`);
    } catch (error) {
      toast.error(t.management.messages.moveError);
    }
  };

  const handleAddPlayer = async (data: any) => {
    try {
      const newPlayer = {
        name: data.name,
        position: data.position,
        team: data.team,
        country: data.country,
        status: t.playersList.status.scouting,
        stage: "scout",
        age: 0,
        stats: data.stats || {},
        physical: { height: "", weight: "", dash50: "", farThrow: "", gripRight: "", gripLeft: "" },
        history: [],
        injuries: "None",
        awards: [],
        agent: { name: "", agency: "", email: "", phone: "" },
        contractOffers: [],
        teamAgreed: false,
        playerAgreed: false,
        documents: [],
        schedule: [],
        videoTitle: t.management.messages.noVideo
      };
      
      await addPlayer(newPlayer as any);
      toast.success(t.management.messages.addSuccess);
      setIsAddPlayerOpen(false);
    } catch (error) {
      toast.error(t.management.messages.addError);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-white">{t.management.pipelineTitle}</h2>
          <p className="text-sm text-slate-400">{t.management.pipelineSubtitle}</p>
        </div>
        <Button onClick={() => setIsAddPlayerOpen(true)} className="bg-orange-500 hover:bg-orange-600 text-white">
          <Plus className="w-4 h-4 mr-2" />
          {t.management.addPlayer}
        </Button>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex gap-4 overflow-x-auto pb-4 min-h-[500px]">
          {["scout", "negotiation", "visa", "flight", "arrival"].map((stage) => {
            const stagePlayers = pipelinePlayers.filter(p => p.stage === stage);
            return (
              <div key={stage} className="flex-1 min-w-[280px] flex flex-col bg-navy-900/30 rounded-xl border border-navy-800">
                <div className="p-4 border-b border-navy-800 flex items-center justify-between bg-navy-900/50 rounded-t-xl">
                  <div className="flex items-center gap-2">
                    <div className={`p-1.5 rounded-md ${getStageColor(stage)} bg-opacity-10`}>
                      {getStageIcon(stage)}
                    </div>
                    <h3 className="font-bold text-slate-200 uppercase text-sm tracking-wider">
                      {t.management.stages[stage as keyof typeof t.management.stages]}
                    </h3>
                  </div>
                  <Badge variant="secondary" className="bg-navy-800 text-slate-400">
                    {stagePlayers.length}
                  </Badge>
                </div>

                <Droppable droppableId={stage}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className={`flex-1 p-3 space-y-3 transition-colors ${
                        snapshot.isDraggingOver ? "bg-navy-800/30" : ""
                      }`}
                    >
                      {stagePlayers.map((player, index) => (
                        // @ts-ignore - React 19 type issue with @hello-pangea/dnd
                        <Draggable key={player.id} draggableId={player.id} index={index}>
                          {(provided, snapshot) => (
                            <Card
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className={`bg-navy-950 border-navy-700 shadow-sm cursor-grab active:cursor-grabbing hover:border-orange-500/50 transition-colors ${
                                snapshot.isDragging ? "shadow-xl border-orange-500 ring-1 ring-orange-500" : ""
                              }`}
                              onClick={() => handleOpenProfile(player)}
                            >
                              <CardContent className="p-3">
                                <div className="flex items-start justify-between mb-2">
                                  <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-400 shrink-0">
                                      {player.name.charAt(0)}
                                    </div>
                                    <div className="min-w-0">
                                      <p className="font-bold text-white text-sm truncate">{player.name}</p>
                                      <p className="text-xs text-slate-500 truncate">{player.position}</p>
                                    </div>
                                  </div>
                                  <GripVertical className="w-4 h-4 text-slate-600 shrink-0" />
                                </div>
                                
                                <div className="flex items-center justify-between mt-3 pt-3 border-t border-navy-800/50">
                                  <div className="text-xs text-slate-400 flex items-center gap-1">
                                    <Plane className="w-3 h-3" />
                                    {player.country}
                                  </div>
                                  <div className="flex gap-1">
                                    {stage === "visa" && (
                                      <Button 
                                        size="sm" 
                                        variant="ghost" 
                                        className="h-6 px-2 text-[10px] text-yellow-400 hover:bg-yellow-500/10 hover:text-yellow-300"
                                        onClick={(e) => { e.stopPropagation(); handleOpenDetail(player, "visa"); }}
                                      >
                                        {t.management.messages.visa}
                                      </Button>
                                    )}
                                    {stage === "flight" && (
                                      <Button 
                                        size="sm" 
                                        variant="ghost" 
                                        className="h-6 px-2 text-[10px] text-purple-400 hover:bg-purple-500/10 hover:text-purple-300"
                                        onClick={(e) => { e.stopPropagation(); handleOpenDetail(player, "flight"); }}
                                      >
                                        {t.management.messages.flight}
                                      </Button>
                                    )}
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            );
          })}
        </div>
      </DragDropContext>

      {isAddPlayerOpen && (
        <AddPlayerForm 
          onClose={() => setIsAddPlayerOpen(false)} 
          onSubmit={handleAddPlayer} 
        />
      )}

      {detailModalOpen && selectedPlayer && (
        <LogisticsDetailModal
          isOpen={detailModalOpen}
          onClose={() => setDetailModalOpen(false)}
          type={detailType}
          player={selectedPlayer}
        />
      )}

      {playerProfileOpen && selectedPlayer && (
        <PlayerDetailModal
          isOpen={playerProfileOpen}
          onClose={() => setPlayerProfileOpen(false)}
          player={selectedPlayer}
        />
      )}
    </div>
  );
}
