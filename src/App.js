import React, { useEffect, useState } from "react";
import axios from "axios";
import ChartByYear from "./components/ChartByYear";
import ChartByCountry from "./components/ChartByCountry";
import ChartByTopic from "./components/ChartByTopic";
import DataTable from "./components/DataTable";

function App() {
  const [filters, setFilters] = useState({
    country: "",
    topic: "",
    end_year: "",
  });

  const [options, setOptions] = useState({
    countries: [],
    topics: [],
    years: [],
  });

  useEffect(() => {
    axios.get("http://localhost:5000/api/filters")
      .then((res) => setOptions(res.data))
      .catch((err) => console.error("Error loading filters:", err));
  }, []);

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const resetFilters = () => {
    setFilters({ country: "", topic: "", end_year: "" });
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
      <h1 style={{ textAlign: "center" }}>Blackcoffer Interactive Dashboard</h1>

      {/* Filter controls */}
      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "10px",
        marginBottom: "20px"
      }}>
        <select name="country" value={filters.country} onChange={handleChange}>
          <option value="">All Countries</option>
          {options.countries.map((c, i) => (
            <option key={i} value={c}>{c}</option>
          ))}
        </select>

        <select name="topic" value={filters.topic} onChange={handleChange}>
          <option value="">All Topics</option>
          {options.topics.map((t, i) => (
            <option key={i} value={t}>{t}</option>
          ))}
        </select>

        <select name="end_year" value={filters.end_year} onChange={handleChange}>
          <option value="">All Years</option>
          {options.years.filter(y => y).map((y, i) => (
            <option key={i} value={y}>{y}</option>
          ))}
        </select>

        <button onClick={resetFilters}>Reset</button>
      </div>

      {/* Charts and Table */}
      <ChartByYear filters={filters} />
      <ChartByCountry filters={filters} />
      <ChartByTopic filters={filters} />
      <DataTable filters={filters} />
    </div>
  );
}

export default App;
