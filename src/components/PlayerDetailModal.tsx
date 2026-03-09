import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  X, 
  FileText, 
  Calendar as CalendarIcon, 
  CheckCircle2, 
  AlertCircle, 
  Upload, 
  Play, 
  User, 
  Briefcase,
  Activity,
  Edit,
  Trash2
} from "lucide-react";
import { toast } from "sonner";
import { Player } from '@/types/player';
import { usePlayerStore } from '@/store/usePlayerStore';
import { AddPlayerForm } from './AddPlayerForm';

interface PlayerDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  player: Player;
}

export function PlayerDetailModal({ isOpen, onClose, player }: PlayerDetailModalProps) {
  const { t } = useLanguage();
  const { deletePlayer, updatePlayer } = usePlayerStore();
  const [activeTab, setActiveTab] = useState<'overview' | 'contract' | 'documents' | 'schedule'>('overview');
  const [isEditing, setIsEditing] = useState(false);
  
  // Initialize state from player data
  const [teamAgreed, setTeamAgreed] = useState(player.teamAgreed);
  const [playerAgreed, setPlayerAgreed] = useState(player.playerAgreed);
  const [isUpdating, setIsUpdating] = useState(false);

  // Reset state when player changes
  useEffect(() => {
    setTeamAgreed(player.teamAgreed);
    setPlayerAgreed(player.playerAgreed);
  }, [player]);

  const handleToggleTeamAgreed = async () => {
    setIsUpdating(true);
    try {
      const newValue = !teamAgreed;
      const isNowSigned = newValue && playerAgreed;
      await updatePlayer(player.id, { 
        teamAgreed: newValue,
        status: isNowSigned ? 'Signed' : player.status,
        stage: isNowSigned ? 'visa' : player.stage
      });
      setTeamAgreed(newValue);
    } catch (error) {
      toast.error("Failed to update agreement status");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleTogglePlayerAgreed = async () => {
    setIsUpdating(true);
    try {
      const newValue = !playerAgreed;
      const isNowSigned = teamAgreed && newValue;
      await updatePlayer(player.id, { 
        playerAgreed: newValue,
        status: isNowSigned ? 'Signed' : player.status,
        stage: isNowSigned ? 'visa' : player.stage
      });
      setPlayerAgreed(newValue);
    } catch (error) {
      toast.error("Failed to update agreement status");
    } finally {
      setIsUpdating(false);
    }
  };

  if (!isOpen) return null;

  const isSigned = teamAgreed && playerAgreed;

  const handleDelete = async () => {
    if (window.confirm(t.playerProfile.messages.deleteConfirm)) {
      try {
        await deletePlayer(player.id);
        toast.success(t.playerProfile.messages.deleteSuccess);
        onClose();
      } catch (error) {
        toast.error(t.playerProfile.messages.deleteError);
      }
    }
  };

  const handleEditSubmit = async (data: any) => {
    try {
      const updatedData = {
        name: data.name,
        country: data.country,
        team: data.team,
        position: data.position,
        age: Number(data.age),
        notes: data.notes,
        stats: {
          era: data.era,
          whip: data.whip,
          k9: data.k9,
          bb9: data.bb9,
          avg: data.avg,
          hr: data.hr,
          rbi: data.rbi,
          ops: data.ops
        }
      };
      await updatePlayer(player.id, updatedData);
      toast.success(t.playerProfile.messages.updateSuccess);
      setIsEditing(false);
    } catch (error) {
      toast.error(t.playerProfile.messages.updateError);
    }
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
        <Card className="w-full max-w-4xl bg-navy-900 border-navy-700 text-slate-200 max-h-[90vh] flex flex-col shadow-2xl">
          {/* Header */}
          <CardHeader className="flex flex-row items-center justify-between border-b border-navy-800 pb-4 bg-navy-950/50 rounded-t-xl shrink-0">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-slate-800 overflow-hidden border-2 border-navy-600">
                 {player.img ? (
                   <img 
                     src={player.img} 
                     alt={player.name} 
                     className="w-full h-full object-cover"
                     referrerPolicy="no-referrer"
                   />
                 ) : (
                   <div className="w-full h-full flex items-center justify-center bg-slate-700 text-slate-400">
                     <User className="w-6 h-6" />
                   </div>
                 )}
              </div>
              <div>
                <CardTitle className="text-xl text-white flex items-center gap-3">
                  {player.name}
                  <Badge variant="outline" className="text-xs font-normal border-slate-600 text-slate-400">
                    {player.position}
                  </Badge>
                  {isSigned && (
                    <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/50">
                      {t.contract.status.signed}
                    </Badge>
                  )}
                </CardTitle>
                <p className="text-sm text-slate-400">{player.country} • {player.team || t.playerProfile.messages.freeAgent}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" onClick={() => setIsEditing(true)} className="text-slate-400 hover:text-white hover:bg-navy-800">
                <Edit className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" onClick={handleDelete} className="text-red-400 hover:text-red-300 hover:bg-red-950/30">
                <Trash2 className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" onClick={onClose} className="text-slate-400 hover:text-white hover:bg-navy-800 ml-2">
                <X className="w-5 h-5" />
              </Button>
            </div>
          </CardHeader>

        {/* Tabs Navigation */}
        <div className="flex border-b border-navy-800 bg-navy-950/30 shrink-0 px-6">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'overview' 
                ? 'border-orange-500 text-orange-500' 
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            {t.playerProfile.tabs.overview}
          </button>
          <button
            onClick={() => setActiveTab('contract')}
            className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'contract' 
                ? 'border-orange-500 text-orange-500' 
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            {t.playerProfile.tabs.contract}
          </button>
          <button
            onClick={() => setActiveTab('documents')}
            className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'documents' 
                ? 'border-orange-500 text-orange-500' 
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            {t.playerProfile.tabs.documents}
          </button>
          <button
            onClick={() => setActiveTab('schedule')}
            className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'schedule' 
                ? 'border-orange-500 text-orange-500' 
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            {t.playerProfile.tabs.schedule}
          </button>
        </div>

        {/* Content Area */}
        <CardContent className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Video Section */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider flex items-center gap-2">
                  <Play className="w-4 h-4" /> {t.playerProfile.video.title}
                </h3>
                <div className="aspect-video bg-black/50 rounded-lg border border-navy-700 flex items-center justify-center relative group cursor-pointer overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60"></div>
                  <Play className="w-16 h-16 text-white/80 group-hover:text-orange-500 transition-colors z-10" />
                  <p className="absolute bottom-4 left-4 text-white font-medium z-10">{player.videoTitle}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Physical Metrics */}
                <div className="space-y-3">
                  <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider flex items-center gap-2">
                    <Activity className="w-4 h-4" /> {t.playerProfile.physical.title}
                  </h3>
                  <div className="bg-navy-950/50 rounded-lg p-4 border border-navy-800 space-y-3">
                    <div className="flex justify-between items-center border-b border-navy-800 pb-2">
                      <span className="text-slate-400">{t.playerProfile.physical.height} / {t.playerProfile.physical.weight}</span>
                      <span className="font-mono text-white">{player.physical.height} / {player.physical.weight}</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-navy-800 pb-2">
                      <span className="text-slate-400">{t.playerProfile.physical.dash50}</span>
                      <span className="font-mono text-white">{player.physical.dash50}</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-navy-800 pb-2">
                      <span className="text-slate-400">{t.playerProfile.physical.farThrow}</span>
                      <span className="font-mono text-white">{player.physical.farThrow}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">{t.playerProfile.physical.grip}</span>
                      <span className="font-mono text-white">R: {player.physical.gripRight} / L: {player.physical.gripLeft}</span>
                    </div>
                  </div>
                </div>

                {/* Bio & History */}
                <div className="space-y-3">
                  <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider flex items-center gap-2">
                    <FileText className="w-4 h-4" /> {t.playerProfile.bio.title}
                  </h3>
                  <div className="bg-navy-950/50 rounded-lg p-4 border border-navy-800 space-y-4">
                    <div>
                      <h4 className="text-xs text-slate-500 mb-1">{t.playerProfile.bio.history}</h4>
                      <ul className="space-y-2 text-sm">
                        {player.history.map((item, index) => (
                          <li key={index} className="flex justify-between">
                            <span className="text-white">{item.team}</span>
                            <span className="text-slate-500">{item.period}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xs text-slate-500 mb-1">{t.playerProfile.bio.injuries}</h4>
                      <p className="text-sm text-slate-300">{player.injuries}</p>
                    </div>
                    {player.awards.length > 0 && (
                      <div>
                        <h4 className="text-xs text-slate-500 mb-1">{t.playerProfile.bio.awards}</h4>
                        <ul className="list-disc list-inside text-sm text-slate-300">
                          {player.awards.map((award, index) => (
                            <li key={index}>{award}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* CONTRACT TAB */}
          {activeTab === 'contract' && (
            <div className="space-y-6">
              {/* Status Section */}
              <div className="bg-navy-950 border border-navy-800 rounded-xl p-6">
                <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-orange-500" />
                  {t.contract.status.title}
                </h3>
                
                <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
                  {/* Team Side */}
                  <div className="flex flex-col items-center gap-3 w-full md:w-1/3">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center border-2 transition-colors ${
                      teamAgreed ? 'bg-emerald-500/20 border-emerald-500 text-emerald-500' : 'bg-navy-900 border-navy-700 text-slate-500'
                    }`}>
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <div className="text-center">
                      <p className="font-medium text-white">{t.contract.status.team}</p>
                      <p className="text-xs text-slate-500">{teamAgreed ? t.contract.status.approved : t.contract.status.pendingApproval}</p>
                    </div>
                    <Button 
                      variant={teamAgreed ? "outline" : "default"}
                      className={teamAgreed ? "border-emerald-500 text-emerald-500" : "bg-blue-600 hover:bg-blue-700"}
                      onClick={handleToggleTeamAgreed}
                      disabled={isUpdating}
                    >
                      {teamAgreed ? t.contract.status.approved : t.contract.actions.approveTeam}
                    </Button>
                  </div>

                  {/* Connector */}
                  <div className="h-px w-full md:w-auto md:h-24 md:w-px bg-navy-700 relative">
                    <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${
                      isSigned ? 'bg-emerald-500 text-white border-emerald-400' : 'bg-navy-900 text-slate-500 border-navy-700'
                    }`}>
                      {isSigned ? t.contract.status.signed : t.contract.status.pending}
                    </div>
                  </div>

                  {/* Player Side */}
                  <div className="flex flex-col items-center gap-3 w-full md:w-1/3">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center border-2 transition-colors ${
                      playerAgreed ? 'bg-emerald-500/20 border-emerald-500 text-emerald-500' : 'bg-navy-900 border-navy-700 text-slate-500'
                    }`}>
                      <User className="w-8 h-8" />
                    </div>
                    <div className="text-center">
                      <p className="font-medium text-white">{t.contract.status.player}</p>
                      <p className="text-xs text-slate-500">{playerAgreed ? t.contract.status.accepted : t.contract.status.pendingAcceptance}</p>
                    </div>
                    <Button 
                      variant={playerAgreed ? "outline" : "default"}
                      className={playerAgreed ? "border-emerald-500 text-emerald-500" : "bg-slate-700 hover:bg-slate-600"}
                      onClick={handleTogglePlayerAgreed}
                      disabled={isUpdating}
                    >
                      {playerAgreed ? t.contract.status.accepted : t.contract.actions.approvePlayer}
                    </Button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Offer History */}
                <div className="space-y-3">
                  <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider">
                    {t.contract.history}
                  </h3>
                  <div className="space-y-2">
                    {player.contractOffers.length > 0 ? (
                      player.contractOffers.map((offer, i) => (
                        <div key={i} className="bg-navy-950/50 p-3 rounded-lg border border-navy-800 flex justify-between items-center">
                          <div>
                            <div className="text-white font-mono">{offer.amount}</div>
                            <div className="text-xs text-slate-500">{offer.date} • {offer.type}</div>
                          </div>
                          <Badge variant={offer.status === 'Rejected' ? 'destructive' : 'secondary'}>
                            {offer.status}
                          </Badge>
                        </div>
                      ))
                    ) : (
                      <div className="text-slate-500 text-sm italic">{t.playerProfile.messages.noOffers}</div>
                    )}
                  </div>
                </div>

                {/* Agent Info */}
                <div className="space-y-3">
                  <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider">
                    {t.contract.agent.title}
                  </h3>
                  <div className="bg-navy-950/50 p-4 rounded-lg border border-navy-800 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center">
                        <User className="w-5 h-5 text-slate-300" />
                      </div>
                      <div>
                        <div className="text-white font-medium">{player.agent.name}</div>
                        <div className="text-xs text-slate-500">{player.agent.agency}</div>
                      </div>
                    </div>
                    <div className="pt-2 border-t border-navy-800 text-sm text-slate-300 space-y-1">
                      <p>Email: {player.agent.email}</p>
                      <p>Phone: {player.agent.phone}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* DOCUMENTS TAB */}
          {activeTab === 'documents' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {player.documents.map((doc, i) => (
                  <div key={i} className="bg-navy-950/50 p-4 rounded-lg border border-navy-800 flex items-start justify-between group hover:border-navy-600 transition-colors">
                    <div className="flex items-start gap-3">
                      <div className="mt-1">
                        {doc.status === 'valid' && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                        {doc.status === 'missing' && <AlertCircle className="w-5 h-5 text-slate-500" />}
                        {doc.status === 'expired' && <AlertCircle className="w-5 h-5 text-red-500" />}
                      </div>
                      <div>
                        <h4 className="text-white font-medium">
                          {doc.type === 'passport' && t.documents.types.passport}
                          {doc.type === 'visa' && t.documents.types.visaApp}
                          {doc.type === 'medical' && t.documents.types.medical}
                          {doc.type === 'photo' && t.documents.types.photo}
                        </h4>
                        <p className="text-xs text-slate-500">{doc.date}</p>
                        <div className="mt-2">
                          <Badge variant={
                            doc.status === 'valid' ? 'default' : 
                            doc.status === 'expired' ? 'destructive' : 'secondary'
                          } className={doc.status === 'valid' ? 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30' : ''}>
                            {t.documents.status[doc.status as keyof typeof t.documents.status]}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white">
                      <Upload className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SCHEDULE TAB */}
          {activeTab === 'schedule' && (
            <div className="space-y-6">
              <div className="relative border-l-2 border-navy-700 ml-3 space-y-8 py-2">
                {player.schedule.map((event, i) => (
                  <div key={i} className="relative pl-8">
                    <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full border-2 ${
                      event.status === 'upcoming' ? 'bg-orange-500 border-orange-500' : 'bg-navy-900 border-navy-600'
                    }`}></div>
                    <div className="bg-navy-950/50 p-4 rounded-lg border border-navy-800">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="text-white font-medium flex items-center gap-2">
                          <CalendarIcon className="w-4 h-4 text-slate-400" />
                          {event.title}
                        </h4>
                        <span className="text-sm font-mono text-orange-400">{event.date}</span>
                      </div>
                      <p className="text-xs text-slate-500">
                        {event.status === 'completed' ? t.playerProfile.messages.completed : t.playerProfile.messages.upcoming}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </CardContent>
      </Card>
      {isEditing && (
        <AddPlayerForm 
          initialData={player}
          onClose={() => setIsEditing(false)}
          onSubmit={handleEditSubmit}
        />
      )}
    </div>
    </>
  );
}
