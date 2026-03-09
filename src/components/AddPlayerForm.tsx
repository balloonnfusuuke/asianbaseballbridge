import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { X } from "lucide-react";

interface AddPlayerFormProps {
  onClose: () => void;
  onSubmit: (data: any) => void;
  initialData?: any;
}

export function AddPlayerForm({ onClose, onSubmit, initialData }: AddPlayerFormProps) {
  const { t } = useLanguage();
  const [playerType, setPlayerType] = useState<"pitcher" | "batter">(
    initialData?.position?.toLowerCase().includes("pitcher") ? "pitcher" : "batter"
  );
  
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    country: initialData?.country || "",
    team: initialData?.team || "",
    position: initialData?.position || "",
    age: initialData?.age || "",
    notes: initialData?.notes || "",
    // Pitcher stats
    era: initialData?.stats?.era || "",
    whip: initialData?.stats?.whip || "",
    k9: initialData?.stats?.k9 || "",
    bb9: initialData?.stats?.bb9 || "",
    // Batter stats
    avg: initialData?.stats?.avg || "",
    hr: initialData?.stats?.hr || "",
    rbi: initialData?.stats?.rbi || "",
    ops: initialData?.stats?.ops || ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ ...formData, playerType, id: initialData?.id });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-lg bg-navy-900 border-navy-700 text-slate-200 max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-center justify-between border-b border-navy-800 pb-4 sticky top-0 bg-navy-900 z-10">
          <CardTitle className="text-white">{initialData ? t.addPlayer.editTitle : t.addPlayer.title}</CardTitle>
          <Button variant="ghost" size="icon" onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </Button>
        </CardHeader>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Info Section */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">{t.addPlayer.fields.name}</label>
                  <input
                    required
                    className="w-full bg-navy-950 border border-navy-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-orange-500"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">{t.addPlayer.fields.age}</label>
                  <input
                    type="number"
                    className="w-full bg-navy-950 border border-navy-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-orange-500"
                    value={formData.age}
                    onChange={(e) => setFormData({...formData, age: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">{t.addPlayer.fields.country}</label>
                  <input
                    className="w-full bg-navy-950 border border-navy-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-orange-500"
                    value={formData.country}
                    onChange={(e) => setFormData({...formData, country: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">{t.addPlayer.fields.team}</label>
                  <input
                    className="w-full bg-navy-950 border border-navy-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-orange-500"
                    value={formData.team}
                    onChange={(e) => setFormData({...formData, team: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400">{t.addPlayer.fields.position}</label>
                <input
                  className="w-full bg-navy-950 border border-navy-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-orange-500"
                  value={formData.position}
                  onChange={(e) => setFormData({...formData, position: e.target.value})}
                />
              </div>
            </div>

            {/* Stats Section */}
            <div className="space-y-4 pt-4 border-t border-navy-800">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-medium text-white">{t.addPlayer.stats.title}</h4>
                <div className="flex bg-navy-950 rounded-lg p-1 border border-navy-800">
                  <button
                    type="button"
                    onClick={() => setPlayerType("pitcher")}
                    className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                      playerType === "pitcher" ? "bg-orange-500 text-white" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {t.addPlayer.stats.pitcher}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPlayerType("batter")}
                    className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                      playerType === "batter" ? "bg-orange-500 text-white" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {t.addPlayer.stats.batter}
                  </button>
                </div>
              </div>

              {playerType === "pitcher" ? (
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs text-slate-500 uppercase">{t.addPlayer.stats.era}</label>
                    <input
                      type="number"
                      step="0.01"
                      placeholder="3.50"
                      className="w-full bg-navy-950 border border-navy-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-orange-500"
                      value={formData.era}
                      onChange={(e) => setFormData({...formData, era: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs text-slate-500 uppercase">{t.addPlayer.stats.whip}</label>
                    <input
                      type="number"
                      step="0.01"
                      placeholder="1.20"
                      className="w-full bg-navy-950 border border-navy-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-orange-500"
                      value={formData.whip}
                      onChange={(e) => setFormData({...formData, whip: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs text-slate-500 uppercase">{t.addPlayer.stats.k9}</label>
                    <input
                      type="number"
                      step="0.1"
                      placeholder="9.5"
                      className="w-full bg-navy-950 border border-navy-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-orange-500"
                      value={formData.k9}
                      onChange={(e) => setFormData({...formData, k9: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs text-slate-500 uppercase">{t.addPlayer.stats.bb9}</label>
                    <input
                      type="number"
                      step="0.1"
                      placeholder="2.5"
                      className="w-full bg-navy-950 border border-navy-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-orange-500"
                      value={formData.bb9}
                      onChange={(e) => setFormData({...formData, bb9: e.target.value})}
                    />
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs text-slate-500 uppercase">{t.addPlayer.stats.avg}</label>
                    <input
                      type="number"
                      step="0.001"
                      placeholder=".280"
                      className="w-full bg-navy-950 border border-navy-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-orange-500"
                      value={formData.avg}
                      onChange={(e) => setFormData({...formData, avg: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs text-slate-500 uppercase">{t.addPlayer.stats.hr}</label>
                    <input
                      type="number"
                      placeholder="25"
                      className="w-full bg-navy-950 border border-navy-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-orange-500"
                      value={formData.hr}
                      onChange={(e) => setFormData({...formData, hr: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs text-slate-500 uppercase">{t.addPlayer.stats.rbi}</label>
                    <input
                      type="number"
                      placeholder="80"
                      className="w-full bg-navy-950 border border-navy-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-orange-500"
                      value={formData.rbi}
                      onChange={(e) => setFormData({...formData, rbi: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs text-slate-500 uppercase">{t.addPlayer.stats.ops}</label>
                    <input
                      type="number"
                      step="0.001"
                      placeholder=".850"
                      className="w-full bg-navy-950 border border-navy-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-orange-500"
                      value={formData.ops}
                      onChange={(e) => setFormData({...formData, ops: e.target.value})}
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-400">{t.addPlayer.fields.notes}</label>
              <textarea
                className="w-full bg-navy-950 border border-navy-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-orange-500 min-h-[100px]"
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
              />
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-navy-800">
              <Button type="button" variant="outline" onClick={onClose}>
                {t.addPlayer.cancel}
              </Button>
              <Button type="submit" className="bg-orange-500 hover:bg-orange-600 text-white">
                {t.addPlayer.submit}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
