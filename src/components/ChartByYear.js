import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";

const ChartByYear = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/aggregate/byEndYear")
      .then((res) => setData(res.data))
      .catch((err) => console.error("Error fetching year data:", err));
  }, []);

  return (
    <div style={{ width: "100%", height: 400 }}>
      <h2 style={{ textAlign: "center" }}>Average Metrics by End Year</h2>
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="_id" label={{ value: "End Year", position: "insideBottomRight", offset: -5 }} />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="avgIntensity" stroke="#8884d8" name="Avg Intensity" />
          <Line type="monotone" dataKey="avgLikelihood" stroke="#82ca9d" name="Avg Likelihood" />
          <Line type="monotone" dataKey="avgRelevance" stroke="#ffc658" name="Avg Relevance" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ChartByYear;
