import React, { useState, useEffect } from "react";
import {
  FunnelChart,
  Funnel,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LabelList,
} from "recharts";

const COLORS = ["#22c55e", "#06b6d4", "#6366f1", "#f97316", "#ec4899"];

const data = [
  { name: "GA", value: 10 },
  { name: "BCA", value: 20 },
  { name: "WCCL", value: 25 },
  { name: "M&SS", value: 30 },
  { name: "BCCL", value: 15 },
];

const namesMap = {
  GA: ["Aditya Singh", "Pulkit Kumar"],
  BCA: ["Chandra Shekhar","Mahendra Kumar Nager","Rajvir Singh","Charan Singh Shekhawat","Kiran Bala"],
  WCCL: ["Bhoomi Sengar","Yashvardhan Singh","Yash Mathur","Anurag Chaudary","Tanmay Trivedi","Nandita","Raghav Khandelwal","Jitendra Singh","Sachin Sharma","Mitesh Singh"],
  "M&SS": ["Aman Mathur","Arpit Sharma","Harvinder Singh Jakhar","Sandeep Sharma","Sakshi Pandey","Sunayana Sharma","Naveen Bhatia","Vijay Sisodia","Sagar Mathur","Juber Khan","Rakesh Kumar Dudhwal","Hardik Varshney","Kaur Jyot Sifat","Vinod Gupta","Piyush Rajliwal","Mahipal Choudhary","Naresh Yadav","Monika Vishwakarma","Bhavya"],
  BCCL: ["Jitendra","Pankaj Sain","Vishnu","Mangat Ram","Rajesh Kumar Brijwasi","Ramesh Chandra Luhar"],
};

const TriangleFunnelWithTable = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [search, setSearch] = useState("");

  // 🔍 Search logic
  useEffect(() => {
    if (!search) {
      setHoveredIndex(null);
      setSelectedCategory(null);
      return;
    }

    const deptIndex = data.findIndex((dept) =>
      namesMap[dept.name].some((name) =>
        name.toLowerCase().includes(search.toLowerCase())
      )
    );

    if (deptIndex !== -1) {
      setHoveredIndex(deptIndex);
      setSelectedCategory(data[deptIndex].name);
    }
  }, [search]);

  // ❌ ESC key close
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        setSelectedCategory(null);
      }
    };

    window.addEventListener("keydown", handleEsc);

    return () => {
      window.removeEventListener("keydown", handleEsc);
    };
  }, []);

  return (
    <div className={`container ${darkMode ? "dark" : "light"}`}>

      {/* Toggle & Search */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "14px",
          alignItems: "center",
        }}
      >
        <button
          onClick={() => setDarkMode(!darkMode)}
          style={{
            padding: "5px 14px",
            borderRadius: "999px",
            border: "none",
            cursor: "pointer",
            fontSize: "12px",
            background: darkMode
              ? "linear-gradient(135deg, #7c3aed, #4f46e5)"
              : "linear-gradient(135deg, #a78bfa, #6366f1)",
            color: "#fff",
          }}
        >
          {darkMode ? "☀ Light" : "🌙 Dark"}
        </button>

        <input
          className="search-box"
          type="text"
          placeholder="Search name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "6px 12px",
            fontSize: "12px",
          }}
        />
      </div>

      {/* Funnel Card */}
      <div className="card" style={{ padding: "14px" }}>
        <h2 className="card-title" style={{ fontSize: "16px" }}>
          Department Distribution
        </h2>

        <ResponsiveContainer width="100%" height={340}>
          <FunnelChart>
            <Tooltip formatter={(value) => `${value}%`} />

            <Funnel data={data} dataKey="value" nameKey="name">
              <LabelList
                position="inside"
                fill={darkMode ? "#fff" : "#000"}
                label={({ payload }) =>
                  `${payload.name} (${payload.value}%)`
                }
              />

              {data.map((entry, index) => {
                const isActive = hoveredIndex === index;

                return (
                  <Cell
                    key={index}
                    fill={COLORS[index]}
                    style={{
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                      transform: isActive ? "scale(1.03)" : "scale(1)",
                    }}
                    onClick={() => setSelectedCategory(entry.name)}
                  />
                );
              })}
            </Funnel>
          </FunnelChart>
        </ResponsiveContainer>
      </div>

      {/* Table */}
      {selectedCategory && (
        <div
          className="table-card"
          style={{
            padding: "12px",
            marginTop: "12px",
            position: "relative",
          }}
        >
          {/* ❌ Close Button */}
          <button
            onClick={() => setSelectedCategory(null)}
            style={{
              position: "absolute",
              top: "8px",
              right: "10px",
              border: "none",
              background: "transparent",
              fontSize: "16px",
              cursor: "pointer",
            }}
          >
            ❌
          </button>

          <h3 style={{ fontSize: "14px" }}>
            {selectedCategory} Members
          </h3>

          <table>
            <tbody>
              {namesMap[selectedCategory].map((name, idx) => (
                <tr key={idx}>
                  <td
                    className="name-item"
                    style={{
                      padding: "6px",
                      fontSize: "12px",
                    }}
                  >
                    {name}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TriangleFunnelWithTable;