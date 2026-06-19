import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { day: "Mon", cpu: 30 },
  { day: "Tue", cpu: 45 },
  { day: "Wed", cpu: 50 },
  { day: "Thu", cpu: 40 },
  { day: "Fri", cpu: 70 },
  { day: "Sat", cpu: 60 },
  { day: "Sun", cpu: 80 },
];

function Charts() {
  return (
    <div className="bg-slate-900 rounded-xl p-6 mt-8">
      <h2 className="text-xl font-bold mb-4">
        CPU Usage Trend
      </h2>

      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <LineChart data={data}>
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="cpu" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Charts;
