import { useSignalData } from "../hooks/useSignalData";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Activity, Radio, Wifi, Zap } from "lucide-react";

// The Dashboard is the main visual interface of the application.
export default function Dashboard() {
  // We use our custom hook here. This gives us access to 'data' (for the chart),
  // 'current' (for the cards), and 'error' (if the server is down), all automatically updating.
  const { data, current, error } = useSignalData();

  // A helper function to change the text color based on how good the signal is.
  const getSignalStrengthColor = (dbm: number) => {
    if (dbm > -50) return "text-white"; // Excellent signal = Bright white
    if (dbm > -70) return "text-neutral-300"; // Okay signal = Light gray
    return "text-neutral-500"; // Bad signal = Dark gray
  };

  return (
    <div className="space-y-8">
      {/* --- HEADER SECTION --- */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-black tracking-tighter uppercase">
            Signal Monitor
          </h1>
          <p className="text-neutral-500">
            Real-time intelligence feed
          </p>
        </div>

        {/* Conditional Rendering: Show a red badge if there is an error, otherwise show a green pulsing badge */}
        {error ? (
          <Badge
            variant="outline"
            className="bg-red-950/20 text-red-500 border-red-500/50"
          >
            DISCONNECTED FROM SERVER
          </Badge>
        ) : (
          <Badge
            variant="outline"
            className="bg-green-950/20 text-green-500 border-green-500/50 animate-pulse"
          >
            LIVE FEED
          </Badge>
        )}
      </div>

      {/* --- METRICS CARDS SECTION --- */}
      {/* A grid that places the 4 cards side-by-side on large screens, or stacks them on mobile */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Card 1: Signal Strength */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium uppercase tracking-wider text-neutral-500">
              Signal Strength
            </CardTitle>
            <Wifi className="w-4 h-4 text-neutral-500" />
          </CardHeader>
          <CardContent>
            {/* We use the helper function here to color the text dynamically */}
            <div
              className={`text-5xl font-black tracking-tighter ${current ? getSignalStrengthColor(current.strength_dbm) : ""}`}
            >
              {/* The '?? "--"' part means: "Show the strength, but if it's null, show '--'" */}
              {current?.strength_dbm ?? "--"}{" "}
              <span className="text-lg font-normal text-neutral-500">dBm</span>
            </div>
          </CardContent>
        </Card>

        {/* Card 2: Quality Score */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium uppercase tracking-wider text-neutral-500">
              Quality Score
            </CardTitle>
            <Zap className="w-4 h-4 text-neutral-500" />
          </CardHeader>
          <CardContent>
            <div className="text-5xl font-black tracking-tighter">
              {current?.quality_score ?? "--"}{" "}
              <span className="text-lg font-normal text-neutral-500">
                / 100
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Card 3: Bandwidth */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium uppercase tracking-wider text-neutral-500">
              Bandwidth
            </CardTitle>
            <Activity className="w-4 h-4 text-neutral-500" />
          </CardHeader>
          <CardContent>
            <div className="text-5xl font-black tracking-tighter">
              {current?.bandwidth_mbps ?? "--"}{" "}
              <span className="text-lg font-normal text-neutral-500">Mbps</span>
            </div>
          </CardContent>
        </Card>

        {/* Card 4: Frequency */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium uppercase tracking-wider text-neutral-500">
              Frequency
            </CardTitle>
            <Radio className="w-4 h-4 text-neutral-500" />
          </CardHeader>
          <CardContent>
            <div className="text-5xl font-black tracking-tighter">
              {current?.frequency_ghz ?? "--"}{" "}
              <span className="text-lg font-normal text-neutral-500">GHz</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* --- CHART SECTION --- */}
      {/* This card spans across all 4 columns (col-span-4) */}
      <Card className="col-span-4">
        <CardHeader>
          <CardTitle className="uppercase tracking-widest text-sm text-neutral-400">
            Signal History
          </CardTitle>
          <CardDescription>Fluctuation analysis over time</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-100 w-full mt-4">
            {/* ResponsiveContainer makes the chart fill the width of the screen */}
            <ResponsiveContainer width="100%" height="100%">
              {/* LineChart takes our 'data' array from the hook and plots it */}
              <LineChart data={data}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#262626"
                  vertical={false}
                />
                <XAxis dataKey="timestamp" hide />
                <YAxis
                  domain={["dataMin - 5", "dataMax + 5"]}
                  stroke="#525252"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#000",
                    border: "1px solid #262626",
                    borderRadius: "8px",
                  }}
                  itemStyle={{ color: "#fff" }}
                />
                <Line
                  type="monotone"
                  dataKey="strength_dbm"
                  stroke="#ffffff"
                  strokeWidth={2}
                  dot={false}
                  animationDuration={300}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
