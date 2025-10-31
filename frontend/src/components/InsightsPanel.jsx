import React, { useEffect, useState } from "react";

export default function InsightsPanel() {
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchInsights() {
      try {
        const response = await fetch("http://localhost:5000/tasks/insights");
        if (!response.ok) throw new Error("Failed to fetch insights");
        const data = await response.json();
        setInsights(data);
      } catch (err) {
        console.error(err);
        setError("Could not load insights");
      } finally {
        setLoading(false);
      }
    }

    fetchInsights();
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center h-40">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    );

  if (error)
    return (
      <div className="bg-red-100 text-red-700 border border-red-300 rounded-md p-4 text-center">
        {error}
      </div>
    );

  return (
    <div className="mt-8 p-6 bg-white drop-shadow-[0_4px_10px_rgba(59,130,246,0.25)] shadow-lg rounded-2xl border border-gray-100 ">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
        🧠 Smart Insights
      </h2>

      {insights ? (
        <>
          <p className="text-gray-600 mb-6">
            <span className="font-medium text-gray-800">Summary:</span>{" "}
            {insights.summary}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <InsightCard title="Total Tasks" value={insights.metrics.totalTasks} color="blue" />
            <InsightCard title="Open Tasks" value={insights.metrics.openTasks} color="yellow" />
            <InsightCard
              title="High Priority"
              value={
                insights.metrics.priorityBreakdown.find(
                  (p) => p.priority === "High"
                )?.count || 0
              }
              color="red"
            />
            <InsightCard
              title="Medium Priority"
              value={
                insights.metrics.priorityBreakdown.find(
                  (p) => p.priority === "Medium"
                )?.count || 0
              }
              color="orange"
            />
            <InsightCard
              title="Low Priority"
              value={
                insights.metrics.priorityBreakdown.find(
                  (p) => p.priority === "Low"
                )?.count || 0
              }
              color="green"
            />
            <InsightCard
              title="Due Soon"
              value={insights.metrics.dueSoonTasks}
              color="purple"
            />
          </div>
        </>
      ) : (
        <p className="text-gray-500 text-center">No insights available yet.</p>
      )}
    </div>
  );
}

function InsightCard({ title, value, color }) {
  const colorMap = {
    blue: "bg-blue-100 text-blue-700 border-blue-200",
    yellow: "bg-yellow-100 text-yellow-700 border-yellow-200",
    red: "bg-red-100 text-red-700 border-red-200",
    orange: "bg-orange-100 text-orange-700 border-orange-200",
    green: "bg-green-100 text-green-700 border-green-200",
    purple: "bg-purple-100 text-purple-700 border-purple-200",
  };

  return (
    <div
      className={`p-4 rounded-xl border shadow-sm hover:shadow-md transition-all duration-300 text-center ${colorMap[color]}`}
    >
      <h3 className="text-sm font-medium">{title}</h3>
      <p className="text-2xl font-bold mt-2">{value}</p>
    </div>
  );
}
