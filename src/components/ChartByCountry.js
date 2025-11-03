import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";

const ChartByCountry = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/aggregate/byCountry")
      .then((res) => setData(res.data))
      .catch((err) => console.error("Error fetching country data:", err));
  }, []);

  return (
    <div style={{ width: "100%", height: 400 }}><br></br><br></br>
      <h2 style={{ textAlign: "center" }}>Top 10 Countries (by Record Count)</h2>
      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="_id" label={{ value: "Country", position: "insideBottomRight", offset: -5 }} />
          <YAxis />
          <Tooltip />
          <Bar dataKey="count" fill="#8884d8" name="Total Records" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ChartByCountry;
