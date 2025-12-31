
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

export default function VisitorHeatmap({ movements }) {
  const zoneData = movements.reduce((acc, move) => {
    const zone = move.zone || "Unknown";
    const item = acc.find((z) => z.zone === zone);
    if (item) item.count += 1;
    else acc.push({ zone, count: 1 });
    return acc;
  }, []);

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={zoneData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="zone" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="count" fill="#3b82f6" />
      </BarChart>
    </ResponsiveContainer>
  );
}
