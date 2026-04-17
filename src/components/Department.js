import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from "recharts";

const API = "http://127.0.0.1:8000";

const departmentNames = {
  LOP1: ["Arpit Sharma","Harvinder Singh Jakhar","Sandeep Sharma","Bhavya","Aditya Singh","Sunayana Sharma","Rakesh Dudhwal","Himesh Choudhary","YASHVARDHAN SINGH",
    "Sachin Sharma","Mitesh Singh","CHANDRA SHEKHAR","MAHENDRA KUMAR NAGER","Pankaj Sain","Vishnu"],
  LOP2: ["Sakshi Pandey","Naveen Bhatia","Vijay Sisodia",
    "Sagar Mathur","Juber Khan","Hardik Varshney",
    "Kaur Jyot Sifat","Bhoomi Sengar",
    "Yash Mathur","Anurag Chaudary"],
  LOM: ["Vinod Gupta","Piyush Rajliwal","Mahipal Choudhary","Naresh Yadav",
    "Monika Vishwakarma","Pulkit Kumar","Tanmay Trivedi","Nandita",
    "Raghav Khandelwal","Jitendra Singh"],
};

const AnimatedLabel = ({ x, y, width, value, dark }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const interval = setInterval(() => {
      start += 1;
      if (start >= value) {
        clearInterval(interval);
        setCount(value);
      } else {
        setCount(start);
      }
    }, 15);

    return () => clearInterval(interval);
  }, [value]);

  return (
    <text
      x={x + width / 2}
      y={y - 6}
      fill={dark ? "#f1f5f9" : "#1f2937"}
      fontWeight="600"
      fontSize="12"
      textAnchor="middle"
    >
      {count}%
    </text>
  );
};

const DepartmentInteractive = () => {
  const [data, setData] = useState([]);
  const [selectedDept, setSelectedDept] = useState(null);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    fetch(`${API}/department`)
      .then((res) => res.json())
      .then((fetchedData) => setData(fetchedData))
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setSelectedDept(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <>
      {/* MAIN CARD */}
      <div
        style={{
          background: dark ? "#0f172a" : "#ffffff",
          color: dark ? "#e5e7eb" : "#111827",
          padding: "25px",
          borderRadius: "12px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          filter: selectedDept ? "blur(4px)" : "none",
          transition: "0.3s",
          position: "relative",
        }}
      >
        {/* 🔥 TOP RIGHT BUTTON */}
        <button
          onClick={() => setDark(!dark)}
          style={{
            position: "absolute",
            top: "12px",
            right: "12px",
            padding: "5px 14px",
            borderRadius: "999px",
            border: "none",
            cursor: "pointer",
            fontSize: "12px",
            fontWeight: "600",
            background: dark
              ? "linear-gradient(135deg, #7c3aed, #4f46e5)"
              : "linear-gradient(135deg, #a78bfa, #6366f1)",
            color: "#fff",
            boxShadow: "0 4px 10px rgba(99,102,241,0.4)",
          }}
        >
          {dark ? "☀ Light" : "🌙 Dark"}
        </button>

        {/* HEADING */}
        <h2 style={{ fontSize: "16px", marginBottom: "14px" }}>
          Department Overview
        </h2>

        {/* CHART */}
        <div
          style={{
            background: dark ? "#1e293b" : "#f8fafc",
            borderRadius: "10px",
            padding: "15px",
          }}
        >
          <ResponsiveContainer width="100%" height={320}>
            <BarChart
              data={data}
              onClick={(e) =>
                e && e.activeLabel && setSelectedDept(e.activeLabel)
              }
            >
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} />

              <XAxis
                dataKey="Department"
                stroke={dark ? "#cbd5e1" : "#475569"}
              />

              <YAxis stroke={dark ? "#cbd5e1" : "#475569"} />

              <Tooltip formatter={(v) => `${v}%`} />

              <Bar
                dataKey="Count"
                fill={dark ? "#818cf8" : "#6366f1"}
                radius={[6, 6, 0, 0]}
              >
                <LabelList content={<AnimatedLabel dark={dark} />} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>

          <p style={{ textAlign: "center", fontSize: "12px", color: "#94a3b8" }}>
            Click a bar to view members
          </p>
        </div>
      </div>

      {/* MODAL */}
      {selectedDept && (
        <div
          onClick={() => setSelectedDept(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "flex-end",
            zIndex: 1000,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "320px",
              height: "100%",
              background: dark ? "#020617" : "#ffffff",
              color: dark ? "#f1f5f9" : "#111827",
              padding: "20px",
              overflowY: "auto",
              boxShadow: "-10px 0 30px rgba(0,0,0,0.3)",
              animation: "slideIn 0.4s ease",
              position: "relative",
            }}
          >
            {/* CLOSE BUTTON */}
            <button
              onClick={() => setSelectedDept(null)}
              style={{
                position: "absolute",
                top: "10px",
                right: "12px",
                fontSize: "20px",
                border: "none",
                background: "none",
                cursor: "pointer",
                color: dark ? "#f1f5f9" : "#111827",
              }}
            >
              ✕
            </button>

            <h3 style={{ marginBottom: "10px" }}>
              {selectedDept} Members
            </h3>

            <ul style={{ listStyle: "none", padding: 0 }}>
              {departmentNames[selectedDept].map((name, i) => (
                <li
                  key={i}
                  style={{
                    padding: "8px 10px",
                    borderRadius: "6px",
                    marginBottom: "6px",
                    background: dark ? "#1e293b" : "#f1f5f9",
                  }}
                >
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <style>
        {`
        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}
      </style>
    </>
  );
};

export default DepartmentInteractive;