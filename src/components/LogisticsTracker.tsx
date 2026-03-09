import { CheckCircle2, Circle, Plane } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";

interface Step {
  id: string;
  title: { en: string; ja: string };
  status: "completed" | "current" | "upcoming";
  date?: string;
}

interface LogisticsTrackerProps {
  steps: Step[];
}

export function LogisticsTracker({ steps }: LogisticsTrackerProps) {
  const { language, t } = useLanguage();

  return (
    <Card className="border-navy-800 bg-navy-900/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Plane className="w-5 h-5 text-orange-500" />
          {t.logistics.title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative">
          {/* Progress Line */}
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-navy-800" />
          
          <div className="space-y-8 relative">
            {steps.map((step) => (
              <div key={step.id} className="flex gap-4 items-start">
                <div className="relative z-10 flex-shrink-0 bg-navy-900">
                  {step.status === "completed" ? (
                    <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                  ) : step.status === "current" ? (
                    <div className="w-8 h-8 rounded-full border-2 border-orange-500 flex items-center justify-center bg-navy-900">
                      <div className="w-3 h-3 rounded-full bg-orange-500 animate-pulse" />
                    </div>
                  ) : (
                    <Circle className="w-8 h-8 text-navy-600" />
                  )}
                </div>
                <div className="flex-1 pt-1">
                  <div className="flex justify-between items-start">
                    <h4 className={cn(
                      "text-sm font-semibold",
                      step.status === "completed" ? "text-slate-200" : 
                      step.status === "current" ? "text-orange-400" : "text-slate-500"
                    )}>
                      {step.title[language]}
                    </h4>
                    {step.date && (
                      <span className="text-xs font-mono text-slate-500 bg-navy-950 px-2 py-0.5 rounded border border-navy-800">
                        {step.date}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    {t.logistics.status[step.status]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
