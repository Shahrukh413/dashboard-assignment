import React from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell
} from "recharts";

const lineData = [
  { name: "Jan", value: 40 },
  { name: "Feb", value: 30 },
  { name: "Mar", value: 20 }
];

const pieData = [
  { name: "Critical", value: 5 },
  { name: "High", value: 8 },
  { name: "Medium", value: 12 },
  { name: "Low", value: 15 }
];
const COLORS = ["#e53935", "#fb8c00", "#fdd835", "#43a047"];

export default function WidgetCard({ widget, onRemove }) {
  return (
    <div className="widget-card">
      <div className="widget-head">
        <strong>{widget.name}</strong>
        <button className="icon-btn" onClick={onRemove}>✖</button>
      </div>

      {widget.type === "chart" && (
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={lineData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="value" stroke="#1976d2" />
          </LineChart>
        </ResponsiveContainer>
      )}

      {widget.type === "pie" && (
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%" cy="50%" outerRadius={70}
              dataKey="value"
              label
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      )}

      {!widget.type && <p className="widget-text">{widget.text}</p>}
    </div>
  );
}
