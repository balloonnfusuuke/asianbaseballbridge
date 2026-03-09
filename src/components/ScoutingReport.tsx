import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bot } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

type ReportLanguage = "en" | "ja" | "local";

interface ScoutingReportProps {
  player: {
    name: string;
    origin: string;
    reports: {
      en: string;
      ja: string;
      local: string;
    };
  };
}

export function ScoutingReport({ player }: ScoutingReportProps) {
  const { language: globalLanguage, t } = useLanguage();
  const [lang, setLang] = useState<ReportLanguage>(globalLanguage);

  // Sync with global language change, but allow manual override
  useEffect(() => {
    setLang(globalLanguage);
  }, [globalLanguage]);

  const getLangLabel = (l: ReportLanguage) => {
    switch (l) {
      case "en": return "English";
      case "ja": return "日本語";
      case "local": return "Local"; 
      default: return "";
    }
  };

  return (
    <Card className="h-full flex flex-col border-navy-800 bg-navy-900/50 backdrop-blur-sm overflow-hidden">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bot className="w-5 h-5 text-orange-500" />
            <CardTitle>{t.report.title}</CardTitle>
          </div>
          <div className="flex gap-1 bg-navy-950 p-1 rounded-lg border border-navy-800">
            {(["ja", "en", "local"] as ReportLanguage[]).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
                  lang === l
                    ? "bg-orange-500 text-white shadow-sm"
                    : "text-slate-400 hover:text-slate-200 hover:bg-navy-800"
                }`}
              >
                {getLangLabel(l)}
              </button>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1 overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={lang}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="prose prose-invert prose-sm max-w-none"
          >
            <div className="whitespace-pre-line leading-relaxed text-slate-300">
              {player.reports[lang]}
            </div>
          </motion.div>
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}
