import React, { useState, useEffect } from "react";
import { FaBookOpen, FaImage, FaQuestionCircle } from "react-icons/fa";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

export default function Progress() {
  const [stats, setStats] = useState({
    summaries: 12,
    captions: 8,
    vqa: 5,
  });

  // Dummy activity history
  const historyData = [
    { day: "Mon", summaries: 2, captions: 1, vqa: 0 },
    { day: "Tue", summaries: 3, captions: 2, vqa: 1 },
    { day: "Wed", summaries: 1, captions: 3, vqa: 0 },
    { day: "Thu", summaries: 4, captions: 1, vqa: 2 },
    { day: "Fri", summaries: 2, captions: 1, vqa: 1 },
  ];

  return (
    <div className="min-h-screen bg-neutral-900 text-white p-6">
      <h1 className="text-4xl font-bold text-center mb-10">Your Progress</h1>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        <div className="bg-neutral-800 p-6 rounded-2xl flex flex-col items-center shadow-lg">
          <FaBookOpen className="text-4xl text-blue-400 mb-2" />
          <p className="text-2xl font-bold">{stats.summaries}</p>
          <p className="text-gray-400">Summaries Created</p>
        </div>
        <div className="bg-neutral-800 p-6 rounded-2xl flex flex-col items-center shadow-lg">
          <FaImage className="text-4xl text-green-400 mb-2" />
          <p className="text-2xl font-bold">{stats.captions}</p>
          <p className="text-gray-400">Images Captioned</p>
        </div>
        <div className="bg-neutral-800 p-6 rounded-2xl flex flex-col items-center shadow-lg">
          <FaQuestionCircle className="text-4xl text-purple-400 mb-2" />
          <p className="text-2xl font-bold">{stats.vqa}</p>
          <p className="text-gray-400">Questions Answered</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Line Chart */}
        <div className="bg-neutral-800 p-6 rounded-2xl shadow-lg">
          <h2 className="text-xl font-semibold mb-4">Weekly Activity</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={historyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#444" />
              <XAxis dataKey="day" stroke="#aaa" />
              <YAxis stroke="#aaa" />
              <Tooltip />
              <Line type="monotone" dataKey="summaries" stroke="#60a5fa" />
              <Line type="monotone" dataKey="captions" stroke="#34d399" />
              <Line type="monotone" dataKey="vqa" stroke="#a78bfa" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div className="bg-neutral-800 p-6 rounded-2xl shadow-lg">
          <h2 className="text-xl font-semibold mb-4">Tool Usage Breakdown</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={[stats]}>
              <CartesianGrid strokeDasharray="3 3" stroke="#444" />
              <XAxis dataKey="name" stroke="#aaa" hide />
              <YAxis stroke="#aaa" />
              <Tooltip />
              <Bar dataKey="summaries" fill="#60a5fa" />
              <Bar dataKey="captions" fill="#34d399" />
              <Bar dataKey="vqa" fill="#a78bfa" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
