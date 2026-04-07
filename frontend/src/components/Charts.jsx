import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

export default function Charts({ spam, safe }) {
  const data = [
    { name: "Spam", value: spam },
    { name: "Not Spam", value: safe },
  ];

  const COLORS = ["#dc2626", "#16a34a"];

  return (
    <div style={{ display: "flex", justifyContent: "center", margin: "20px 0" }}>
      <PieChart width={300} height={300}>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          outerRadius={100}
          fill="#8884d8"
          dataKey="value"
          label
        >
          {data.map((entry, index) => (
            <Cell key={index} fill={COLORS[index]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}