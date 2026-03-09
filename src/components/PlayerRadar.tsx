import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";

interface Metric {
  subject: string;
  A: number; // Player
  B: number; // League Average
  fullMark: number;
}

interface PlayerRadarProps {
  data: Metric[];
  playerName: string;
}

export function PlayerRadar({ data, playerName }: PlayerRadarProps) {
  const { t } = useLanguage();

  return (
    <Card className="h-full border-navy-800 bg-navy-900/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>{t.radar.title}</span>
          <span className="text-xs font-mono text-orange-400 bg-orange-400/10 px-2 py-1 rounded">
            {t.radar.vsAvg}
          </span>
        </CardTitle>
        <CardDescription>
          {t.radar.description} {playerName}
        </CardDescription>
      </CardHeader>
      <CardContent className="pb-0">
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
              <PolarGrid stroke="#233554" />
              <PolarAngleAxis
                dataKey="subject"
                tick={{ fill: "#94a3b8", fontSize: 12 }}
              />
              <PolarRadiusAxis
                angle={30}
                domain={[0, 100]}
                tick={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0a192f",
                  borderColor: "#233554",
                  color: "#f1f5f9",
                }}
                itemStyle={{ color: "#f1f5f9" }}
              />
              <Radar
                name={playerName}
                dataKey="A"
                stroke="#f97316"
                strokeWidth={3}
                fill="#f97316"
                fillOpacity={0.4}
              />
              <Radar
                name="League Avg"
                dataKey="B"
                stroke="#64748b"
                strokeWidth={2}
                fill="#64748b"
                fillOpacity={0.1}
                strokeDasharray="4 4"
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
