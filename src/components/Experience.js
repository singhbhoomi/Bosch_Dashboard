import React, { useEffect, useState, useRef } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const TOTAL = 42;

const experienceData = [
  {
    name: "0–1 yrs",
    value: 12,
    color: "#ef4444",
    members: [
      "Bhoomi Sengar","Mitesh Singh","Sachin Sharma","Pulkit Kumar",
      "Yashvardhan Singh","Aditya",
      "Nandita","Jitendra","Himesh Choudhary", "Bhavya","Tanmay Trivedi","Juber Khan","Hardik Vashney","Monika Vishwakarma"
    ],
  },
  {
    name: "1–3 yrs",
    value: 20,
    color: "#f59e0b",
    members: ["Piyush Rajliwal","Jyot Sifat Kaur","Anurag Chaudhary","Yash Mathur","Raghav",],
  },
  {
    name: "3–5 yrs",
    value: 15,
    color: "#10b981",
    members: ["Rakesh Dudhwal","Sakshi Pandey", "Sagar Mathur","Mahipal Choudhary"],
  },
  {
    name: "5+ yrs",
    value: 8,
    color: "#3b82f6",
    members: ["Aman Mathur","Sunayana Sharma","Naresh Yadav","Naveen Bhatia","Vijay Sisodia","Harvinder Singh Jakhar", "Arpit Sharma","Sandeep Sharma","Vinod Gupta"],
  },
];

const Experience = () => {
  const [data, setData] = useState([]);
  const [selected, setSelected] = useState(null);
  const [dark, setDark] = useState(false);
  const [search, setSearch] = useState("");
  const modalRef = useRef(null);

  useEffect(() => {
    setData(experienceData);
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        setSelected(null);
      }
    };
    if (selected) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [selected]);

  return (
    <>
      {/* MAIN CARD */}
      <div
        style={{
          background: dark ? "#0f172a" : "#ffffff",
          color: dark ? "#e5e7eb" : "#111827",
          padding: "18px",
          borderRadius: "14px",
          boxShadow: "0 10px 28px rgba(0,0,0,0.12)",
          filter: selected ? "blur(2px)" : "none",
          transition: "0.3s",
          maxWidth: "460px",
          position: "relative",
        }}
      >
        {/* TOP RIGHT BUTTON */}
        <button
          onClick={() => setDark(!dark)}
          style={{
            position: "absolute",
            top: "12px",
            right: "12px",
            padding: "5px 12px",
            borderRadius: "999px",
            border: "none",
            fontSize: "12px",
            background: dark
              ? "linear-gradient(135deg, #7c3aed, #4f46e5)"
              : "linear-gradient(135deg, #a78bfa, #6366f1)",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          {dark ? "☀ Light" : "🌙 Dark"}
        </button>

        {/* HEADING */}
        <h2 style={{ fontSize: "16px", marginBottom: "14px" }}>
          Experience Distribution
        </h2>

        {/* SEARCH */}
        <input
          type="text"
          placeholder="Search member..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "100%",
            padding: "7px 12px",
            borderRadius: "20px",
            border: "1px solid #c7d2fe",
            marginBottom: "14px",
            fontSize: "12px",
            background: dark ? "#020617" : "#fff",
            color: dark ? "#e5e7eb" : "#111",
          }}
        />

        {/* CHART */}
        <div style={{ height: "280px", position: "relative" }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                innerRadius={55}
                outerRadius={95}
                paddingAngle={4}
                onClick={(d) => setSelected(d?.payload)}
              >
                {data.map((entry, index) => {
                  const match =
                    search &&
                    entry.members.some((m) =>
                      m.toLowerCase().includes(search.toLowerCase())
                    );

                  return (
                    <Cell
                      key={index}
                      fill={entry.color}
                      style={{
                        opacity: search && !match ? 0.3 : 1,
                        cursor: "pointer",
                      }}
                    />
                  );
                })}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>

          {/* CENTER TEXT */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%,-50%)",
              textAlign: "center",
            }}
          >
            <h2 style={{ margin: 0, fontSize: "20px" }}>{TOTAL}</h2>
            <p style={{ margin: 0, fontSize: "12px", color: "#94a3b8" }}>
              Employees
            </p>
          </div>
        </div>

        {/* LEGEND */}
        <div
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
            marginTop: "14px",
          }}
        >
          {data.map((item, i) => {
            const percent = Math.round((item.value / TOTAL) * 100);

            return (
              <div
                key={i}
                onClick={() => setSelected(item)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "12px",
                  cursor: "pointer",
                  padding: "4px 8px",
                  borderRadius: "6px",
                  background: dark ? "#1e293b" : "#f1f5f9",
                }}
              >
                <div
                  style={{
                    width: "9px",
                    height: "9px",
                    background: item.color,
                    borderRadius: "50%",
                  }}
                ></div>
                <span>{item.name}</span>
                <span style={{ color: "#94a3b8" }}>{percent}%</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* MODAL */}
      {selected && (
        <div
          ref={modalRef}
          style={{
            position: "fixed",
            right: 0,
            top: 0,
            width: "260px",
            height: "100vh",
            background: dark ? "#020617" : "#fff",
            padding: "16px",
            fontSize: "13px",
            boxShadow: "-8px 0 20px rgba(0,0,0,0.25)",
            zIndex: 1000,
          }}
        >
          <button
            onClick={() => setSelected(null)}
            style={{
              position: "absolute",
              top: "10px",
              right: "12px",
              fontSize: "18px",
              border: "none",
              background: "none",
              cursor: "pointer",
            }}
          >
            ✕
          </button>

          <h3 style={{ fontSize: "14px", marginBottom: "6px" }}>
            {selected?.name}
          </h3>
          <p style={{ fontSize: "12px", color: "#94a3b8" }}>Members</p>

          <ul style={{ listStyle: "none", padding: 0 }}>
            {selected?.members?.map((m, i) => (
              <li
                key={i}
                style={{
                  padding: "6px",
                  marginBottom: "6px",
                  borderRadius: "6px",
                  background: dark ? "#1e293b" : "#f1f5f9",
                }}
              >
                {m}
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
};

export default Experience;