import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";
import { X, Upload, Calendar, Plane, FileText } from "lucide-react";

interface LogisticsDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: "visa" | "flight";
  player: any;
}

export function LogisticsDetailModal({ isOpen, onClose, type, player }: LogisticsDetailModalProps) {
  const { t } = useLanguage();
  
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl bg-navy-900 border-navy-700 text-slate-200 shadow-2xl">
        <CardHeader className="flex flex-row items-center justify-between border-b border-navy-800 pb-4">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${type === 'visa' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-purple-500/20 text-purple-400'}`}>
              {type === 'visa' ? <FileText className="w-5 h-5" /> : <Plane className="w-5 h-5" />}
            </div>
            <div>
              <CardTitle className="text-white">
                {type === 'visa' ? t.logisticsDetail.visa.title : t.logisticsDetail.flight.title}
              </CardTitle>
              <p className="text-sm text-slate-400 mt-1">
                {player.name} ({player.country})
              </p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </Button>
        </CardHeader>
        
        <CardContent className="pt-6 space-y-6">
          {type === 'visa' ? (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-slate-500 uppercase">{t.logisticsDetail.visa.passportNumber}</label>
                  <input 
                    type="text" 
                    defaultValue="AA1234567"
                    className="w-full bg-navy-950 border border-navy-700 rounded-md px-3 py-2 text-sm text-white font-mono"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-slate-500 uppercase">{t.logisticsDetail.visa.expiryDate}</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input 
                      type="text" 
                      defaultValue="2028-05-20"
                      className="w-full bg-navy-950 border border-navy-700 rounded-md pl-10 pr-3 py-2 text-sm text-white font-mono"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium text-slate-500 uppercase">{t.logisticsDetail.visa.status}</label>
                <div className="flex items-center gap-4 p-3 bg-navy-950 rounded-lg border border-navy-800">
                  <div className="w-3 h-3 rounded-full bg-yellow-500 animate-pulse"></div>
                  <span className="text-sm text-yellow-400 font-medium">{t.logisticsDetail.visa.processing}</span>
                  <span className="text-xs text-slate-500 ml-auto">{t.logisticsDetail.visa.updated}: 2 days ago</span>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-medium text-slate-500 uppercase">{t.logisticsDetail.visa.documents}</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex items-center justify-between p-3 bg-navy-950 rounded-lg border border-navy-800">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-slate-400" />
                      <span className="text-sm text-slate-300">Passport Scan.pdf</span>
                    </div>
                    <span className="text-xs text-emerald-400">{t.logisticsDetail.visa.uploaded}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-navy-950 rounded-lg border border-navy-800 border-dashed hover:border-orange-500/50 transition-colors cursor-pointer group">
                    <div className="flex items-center gap-2">
                      <Upload className="w-4 h-4 text-slate-500 group-hover:text-orange-500" />
                      <span className="text-sm text-slate-500 group-hover:text-slate-300">{t.logisticsDetail.visa.upload}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-slate-500 uppercase">{t.logisticsDetail.flight.airline}</label>
                  <input 
                    type="text" 
                    defaultValue="Japan Airlines"
                    className="w-full bg-navy-950 border border-navy-700 rounded-md px-3 py-2 text-sm text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-slate-500 uppercase">{t.logisticsDetail.flight.flightNumber}</label>
                  <input 
                    type="text" 
                    defaultValue="JL 034"
                    className="w-full bg-navy-950 border border-navy-700 rounded-md px-3 py-2 text-sm text-white font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-slate-500 uppercase">{t.logisticsDetail.flight.departure}</label>
                  <div className="p-3 bg-navy-950 rounded-lg border border-navy-800">
                    <div className="text-sm text-white font-medium">BKK (Bangkok)</div>
                    <div className="text-xs text-slate-400 mt-1">Nov 15, 22:05</div>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-slate-500 uppercase">{t.logisticsDetail.flight.arrival}</label>
                  <div className="p-3 bg-navy-950 rounded-lg border border-navy-800">
                    <div className="text-sm text-white font-medium">HND (Tokyo)</div>
                    <div className="text-xs text-slate-400 mt-1">Nov 16, 05:40</div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium text-slate-500 uppercase">{t.logisticsDetail.flight.bookingRef}</label>
                <div className="flex items-center justify-between p-3 bg-navy-950 rounded-lg border border-navy-800">
                  <span className="text-lg font-mono text-orange-400 tracking-widest">XJ92KL</span>
                  <Badge variant="outline" className="text-emerald-400 border-emerald-500/30 bg-emerald-500/10">{t.logisticsDetail.flight.confirmed}</Badge>
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-end gap-3 pt-4 border-t border-navy-800">
            <Button variant="outline" onClick={onClose}>
              {t.logisticsDetail.close}
            </Button>
            <Button className="bg-orange-500 hover:bg-orange-600 text-white">
              {t.logisticsDetail.save}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
