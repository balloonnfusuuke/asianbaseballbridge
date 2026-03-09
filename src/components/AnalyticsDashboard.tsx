import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";

const COUNTRY_DATA = [
  { name: "Thailand", value: 12, color: "#f97316" }, // Orange
  { name: "Taiwan", value: 25, color: "#3b82f6" },  // Blue
  { name: "Korea", value: 18, color: "#ef4444" },   // Red
  { name: "India", value: 8, color: "#10b981" },    // Emerald
  { name: "Philippines", value: 15, color: "#eab308" } // Yellow
];

const VELOCITY_DATA = [
  { country: "USA (Avg)", velocity: 151 },
  { country: "Japan", velocity: 146 },
  { country: "Taiwan", velocity: 145 },
  { country: "Korea", velocity: 144 },
  { country: "Thailand", velocity: 138 },
  { country: "India", velocity: 132 },
];

export function AnalyticsDashboard() {
  const { t } = useLanguage();

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">{t.analytics.title}</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Distribution Chart */}
        <Card className="border-navy-800 bg-navy-900/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>{t.analytics.distribution}</CardTitle>
            <CardDescription>{t.analytics.distributionDesc}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={COUNTRY_DATA}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {COUNTRY_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="rgba(0,0,0,0)" />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: "#0a192f", borderColor: "#233554", color: "#f1f5f9" }}
                    itemStyle={{ color: "#f1f5f9" }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap justify-center gap-4 mt-4">
              {COUNTRY_DATA.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm text-slate-400">{item.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Velocity Chart */}
        <Card className="border-navy-800 bg-navy-900/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>{t.analytics.velocity}</CardTitle>
            <CardDescription>{t.analytics.velocityDesc}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={VELOCITY_DATA} layout="vertical" margin={{ left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#233554" horizontal={false} />
                  <XAxis type="number" domain={[120, 160]} hide />
                  <YAxis 
                    dataKey="country" 
                    type="category" 
                    tick={{ fill: "#94a3b8", fontSize: 12 }} 
                    width={80}
                  />
                  <Tooltip 
                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                    contentStyle={{ backgroundColor: "#0a192f", borderColor: "#233554", color: "#f1f5f9" }}
                  />
                  <Bar dataKey="velocity" fill="#f97316" radius={[0, 4, 4, 0]} barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
