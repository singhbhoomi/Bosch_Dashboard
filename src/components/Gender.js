import React, { useState, useEffect } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { FaMale, FaFemale, FaUsers } from "react-icons/fa";
import "../App.css";

const COLORS = ["#6366f1", "#ec4899"];

const data = [
  { name: "Male", value: 83 },
  { name: "Female", value: 17 },
];

const Gender = () => {
  const [theme, setTheme] = useState("light");

  // Load theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) setTheme(savedTheme);
  }, []);

  // Save theme
  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div className={`container ${theme}`}>

      <button
  onClick={() => setTheme(theme === "light" ? "dark" : "light")}
  style={{
    padding: "6px 18px",
    borderRadius: "999px",
    border: "none",
    cursor: "pointer",
    background: "#6366f1", // ✅ Purple color
    color: "#fff",
    fontSize: "13px",
    fontWeight: "500",  
    boxShadow: "0 6px 10px rgba(99, 102, 241, 0.4)",
    transition: "0.3s",
  }}
  onMouseOver={(e) => (e.target.style.background = "#4f46e5")}
  onMouseOut={(e) => (e.target.style.background = "#6366f1")}
>
  {theme === "dark" ? "☀ Light" : "🌙 Dark"}
</button>

      <div className="experience-container">
        <h2 className="experience-title">Gender Distribution</h2>

        <div className="gender-wrapper">

          {/* LEFT */}
          <div className="gender-left">
            <div className="top-cards">

              <div className="stat-card">
                <FaUsers size={26} />
                <p>Total</p>
                <b>42</b>
              </div>

              <div className="stat-card male">
                <FaMale size={26} />
                <p>Male</p>
                <b>83%</b>
              </div>

              <div className="stat-card female">
                <FaFemale size={26} />
                <p>Female</p>
                <b>17%</b>
              </div>

            </div>

            <div className="chart-box">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    dataKey="value"
                    innerRadius={60}
                    outerRadius={90}
                    animationDuration={1500}
                  >
                    {data.map((_, i) => (
                      <Cell key={i} fill={COLORS[i]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>

              <div className="center-text">
                <div className="male">83% Male</div>
                <div className="female">17% Female</div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default Gender;