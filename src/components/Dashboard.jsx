import { useEffect, useState } from "react";
import VisitorHeatmap from "./VisitorHeatmap";
import api from "../services/api";

export default function Dashboard() {
  const [totalVisitors, setTotalVisitors] = useState(0);
  const [movements, setMovements] = useState([]);

  useEffect(() => {
    const fetchTotalVisitors = async () => {
      try {
        const res = await api.get("/visitors");
        setTotalVisitors(res.data.length);
      } catch (err) {
        console.error("Failed to fetch total visitors:", err);
      }
    };

    fetchTotalVisitors();
    const interval = setInterval(fetchTotalVisitors, 5000);
    return () => clearInterval(interval);
  }, []);

  // Fetch movements
  useEffect(() => {
    const fetchMovements = async () => {
      try {
        const res = await api.get("/movements");
        setMovements(res.data);
      } catch (err) {
        console.error("Failed to fetch movements:", err);
      }
    };

    fetchMovements();
    const interval = setInterval(fetchMovements, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className=" min-h-screen bg-gray-50 pt-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Smart Visitor Management Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white p-6 rounded shadow text-center">
            <h2 className="text-xl font-semibold mb-2">Total Registered Visitors</h2>
            <p className="text-2xl font-bold text-blue-600">{totalVisitors}</p>
          </div>
          <div className="bg-white p-6 rounded shadow text-center">
            <h2 className="text-xl font-semibold mb-2">Total Movements</h2>
            <p className="text-2xl font-bold text-green-600">{movements.length}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-semibold mb-4 text-center">Visitor Heatmap</h2>
          <VisitorHeatmap movements={movements} />
        </div>
      </div>
    </div>
  );
}
