import { useState, useMemo, useEffect } from "react";

const COLORS = {
  income: "#22c55e",
  expense: "#ef4444",
  food: "#f97316",
  transport: "#3b82f6",
  entertainment: "#a855f7",
  health: "#ec4899",
  shopping: "#eab308",
  utilities: "#14b8a6",
  salary: "#22c55e",
  freelance: "#06b6d4",
  investment: "#8b5cf6",
  other: "#6b7280",
};

const INITIAL_TRANSACTIONS = [
  { id: 1, date: "2026-03-01", description: "Monthly Salary", amount: 85000, category: "salary", type: "income" },
  { id: 2, date: "2026-03-02", description: "Grocery Store", amount: -3200, category: "food", type: "expense" },
  { id: 3, date: "2026-03-03", description: "Uber Ride", amount: -450, category: "transport", type: "expense" },
  { id: 4, date: "2026-03-05", description: "Netflix", amount: -649, category: "entertainment", type: "expense" },
  { id: 5, date: "2026-03-06", description: "Freelance Project", amount: 22000, category: "freelance", type: "income" },
  { id: 6, date: "2026-03-07", description: "Electricity Bill", amount: -2800, category: "utilities", type: "expense" },
  { id: 7, date: "2026-03-09", description: "Restaurant Dinner", amount: -1850, category: "food", type: "expense" },
  { id: 8, date: "2026-03-10", description: "Pharmacy", amount: -960, category: "health", type: "expense" },
  { id: 9, date: "2026-03-12", description: "Online Shopping", amount: -4200, category: "shopping", type: "expense" },
  { id: 10, date: "2026-03-14", description: "Metro Card", amount: -500, category: "transport", type: "expense" },
  { id: 11, date: "2026-03-15", description: "Dividend Income", amount: 5500, category: "investment", type: "income" },
  { id: 12, date: "2026-03-16", description: "Swiggy Order", amount: -720, category: "food", type: "expense" },
  { id: 13, date: "2026-03-18", description: "Gym Membership", amount: -2000, category: "health", type: "expense" },
  { id: 14, date: "2026-03-20", description: "Spotify Premium", amount: -119, category: "entertainment", type: "expense" },
  { id: 15, date: "2026-03-22", description: "Consulting Fee", amount: 15000, category: "freelance", type: "income" },
  { id: 16, date: "2026-03-23", description: "Internet Bill", amount: -999, category: "utilities", type: "expense" },
  { id: 17, date: "2026-03-25", description: "Clothes Shopping", amount: -3500, category: "shopping", type: "expense" },
  { id: 18, date: "2026-03-26", description: "Doctor Visit", amount: -1500, category: "health", type: "expense" },
  { id: 19, date: "2026-03-28", description: "Amazon Purchase", amount: -2200, category: "shopping", type: "expense" },
  { id: 20, date: "2026-03-30", description: "Weekend Trip", amount: -8500, category: "entertainment", type: "expense" },
  { id: 21, date: "2026-02-01", description: "Monthly Salary", amount: 85000, category: "salary", type: "income" },
  { id: 22, date: "2026-02-05", description: "Grocery Store", amount: -2900, category: "food", type: "expense" },
  { id: 23, date: "2026-02-08", description: "Freelance Project", amount: 18000, category: "freelance", type: "income" },
  { id: 24, date: "2026-02-12", description: "Shopping Mall", amount: -5600, category: "shopping", type: "expense" },
  { id: 25, date: "2026-02-15", description: "Dividend Income", amount: 4200, category: "investment", type: "income" },
  { id: 26, date: "2026-02-18", description: "Utilities", amount: -3100, category: "utilities", type: "expense" },
  { id: 27, date: "2026-02-20", description: "Entertainment", amount: -2800, category: "entertainment", type: "expense" },
  { id: 28, date: "2026-02-25", description: "Transport", amount: -1200, category: "transport", type: "expense" },
  { id: 29, date: "2026-01-01", description: "Monthly Salary", amount: 85000, category: "salary", type: "income" },
  { id: 30, date: "2026-01-10", description: "Freelance", amount: 12000, category: "freelance", type: "income" },
  { id: 31, date: "2026-01-15", description: "Shopping", amount: -7200, category: "shopping", type: "expense" },
  { id: 32, date: "2026-01-20", description: "Food", amount: -3600, category: "food", type: "expense" },
  { id: 33, date: "2026-01-25", description: "Health", amount: -2400, category: "health", type: "expense" },
  { id: 34, date: "2026-01-28", description: "Utilities", amount: -2600, category: "utilities", type: "expense" },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatCurrency(n) {
  if (Math.abs(n) >= 100000) return `₹${(n / 100000).toFixed(1)}L`;
  if (Math.abs(n) >= 1000) return `₹${(n / 1000).toFixed(1)}K`;
  return `₹${n}`;
}
function formatFull(n) {
  return `₹${Math.abs(n).toLocaleString("en-IN")}`;
}

const BarChart = ({ data, height = 140 }) => {
  const max = Math.max(...data.map((d) => Math.abs(d.value)), 1);
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height, paddingTop: 8 }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, height: "100%" }}>
          <div style={{ flex: 1, width: "100%", display: "flex", alignItems: "flex-end" }}>
            <div
              style={{
                width: "100%",
                height: `${(Math.abs(d.value) / max) * 100}%`,
                background: d.color || "#3b82f6",
                borderRadius: "4px 4px 0 0",
                minHeight: 3,
                transition: "height 0.5s ease",
              }}
            />
          </div>
          <span style={{ fontSize: 10, color: "#9ca3af", textAlign: "center" }}>{d.label}</span>
        </div>
      ))}
    </div>
  );
};

const DonutChart = ({ data, size = 120 }) => {
  const total = data.reduce((s, d) => s + d.value, 0);
  let angle = -90;
  const slices = data.map((d) => {
    const pct = d.value / total;
    const start = angle;
    const sweep = pct * 360;
    angle += sweep;
    return { ...d, pct, start, sweep };
  });
  const toXY = (a, r) => {
    const rad = (a * Math.PI) / 180;
    return [50 + r * Math.cos(rad), 50 + r * Math.sin(rad)];
  };
  const largeArc = (s) => (s >= 180 ? 1 : 0);
  return (
    <svg viewBox="0 0 100 100" width={size} height={size}>
      {slices.map((s, i) => {
        if (s.sweep < 0.5) return null;
        const [x1, y1] = toXY(s.start, 40);
        const [x2, y2] = toXY(s.start + s.sweep, 40);
        return (
          <path
            key={i}
            d={`M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArc(s.sweep)} 1 ${x2} ${y2} Z`}
            fill={s.color}
            opacity={0.9}
          />
        );
      })}
      <circle cx="50" cy="50" r="24" fill="none" stroke="currentColor" strokeOpacity={0.05} strokeWidth={0} />
      <circle cx="50" cy="50" r="24" fill="#ffffff" fillOpacity={1} />    </svg>
  );
};

const LineChart = ({ data, height = 100, color = "#3b82f6" }) => {
  if (!data.length) return null;
  const vals = data.map((d) => d.value);
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const range = max - min || 1;
  const w = 300, h = height;
  const pts = data.map((d, i) => {
    const x = (i / (data.length - 1)) * (w - 20) + 10;
    const y = h - 10 - ((d.value - min) / range) * (h - 20);
    return `${x},${y}`;
  });
  const area = `M ${pts[0]} ${pts.slice(1).map((p) => `L ${p}`).join(" ")} L ${(data.length - 1) / (data.length - 1) * (w - 20) + 10},${h} L 10,${h} Z`;
  const line = `M ${pts[0]} ${pts.slice(1).map((p) => `L ${p}`).join(" ")}`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height={height} style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#lg)" />
      <path d={line} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {data.map((d, i) => {
        const [x, y] = pts[i].split(",").map(Number);
        return <circle key={i} cx={x} cy={y} r="3" fill={color} />;
      })}
    </svg>
  );
};

const Badge = ({ label, color }) => (
  <span style={{
    background: color + "22",
    color: color,
    fontSize: 11,
    fontWeight: 600,
    padding: "2px 8px",
    borderRadius: 20,
    textTransform: "capitalize",
    letterSpacing: "0.03em",
  }}>{label}</span>
);

const Modal = ({ onClose, onSave, initial }) => {
  const [form, setForm] = useState(initial || {
    date: new Date().toISOString().split("T")[0],
    description: "",
    amount: "",
    category: "food",
    type: "expense",
  });
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const categories = ["food", "transport", "entertainment", "health", "shopping", "utilities", "salary", "freelance", "investment", "other"];

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 50,
      display: "flex", alignItems: "center", justifyContent: "center", padding: 16
    }}>
      <div style={{
        background: "#1a1a2e", border: "1px solid #2d2d4e", borderRadius: 16,
        padding: 28, width: "100%", maxWidth: 420, color: "#e2e8f0"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: "#f1f5f9" }}>
            {initial ? "Edit Transaction" : "Add Transaction"}
          </h3>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#94a3b8", cursor: "pointer", fontSize: 20 }}>×</button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {[
            { label: "Description", key: "description", type: "text" },
            { label: "Date", key: "date", type: "date" },
            { label: "Amount (₹)", key: "amount", type: "number" },
          ].map(({ label, key, type }) => (
            <div key={key}>
              <label style={{ fontSize: 12, color: "#94a3b8", display: "block", marginBottom: 4 }}>{label}</label>
              <input
                type={type}
                value={form[key]}
                onChange={(e) => set(key, e.target.value)}
                style={{
                  width: "100%", padding: "8px 12px", background: "#0f0f23", border: "1px solid #2d2d4e",
                  borderRadius: 8, color: "#f1f5f9", fontSize: 14, boxSizing: "border-box"
                }}
              />
            </div>
          ))}
          <div>
            <label style={{ fontSize: 12, color: "#94a3b8", display: "block", marginBottom: 4 }}>Type</label>
            <select value={form.type} onChange={(e) => set("type", e.target.value)}
              style={{ width: "100%", padding: "8px 12px", background: "#0f0f23", border: "1px solid #2d2d4e", borderRadius: 8, color: "#f1f5f9", fontSize: 14 }}>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
          <div>
            <label style={{ fontSize: 12, color: "#94a3b8", display: "block", marginBottom: 4 }}>Category</label>
            <select value={form.category} onChange={(e) => set("category", e.target.value)}
              style={{ width: "100%", padding: "8px 12px", background: "#0f0f23", border: "1px solid #2d2d4e", borderRadius: 8, color: "#f1f5f9", fontSize: 14 }}>
              {categories.map((c) => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
            </select>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
          <button onClick={onClose} style={{
            flex: 1, padding: "9px", background: "transparent", border: "1px solid #2d2d4e",
            borderRadius: 8, color: "#94a3b8", cursor: "pointer", fontSize: 14
          }}>Cancel</button>
          <button onClick={() => {
            if (!form.description || !form.amount || !form.date) return;
            const amt = parseFloat(form.amount);
            onSave({ ...form, amount: form.type === "expense" ? -Math.abs(amt) : Math.abs(amt) });
          }} style={{
            flex: 1, padding: "9px", background: "#6366f1", border: "none",
            borderRadius: 8, color: "white", cursor: "pointer", fontSize: 14, fontWeight: 600
          }}>Save</button>
        </div>
      </div>
    </div>
  );
};

export default function FinanceDashboard() {
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem("fin_txns");
      return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
    } catch { return INITIAL_TRANSACTIONS; }
  });
  const [role, setRole] = useState("admin");
  const [activeTab, setActiveTab] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [sidebarWidth, setSidebarWidth] = useState(220);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCat, setFilterCat] = useState("all");
  const [sortKey, setSortKey] = useState("date");
  const [sortDir, setSortDir] = useState("desc");
  const [showModal, setShowModal] = useState(false);
  const [editTxn, setEditTxn] = useState(null);
  const [darkMode] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
  const handleResize = () => setIsMobile(window.innerWidth <= 768);
  window.addEventListener("resize", handleResize);
  return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    try { localStorage.setItem("fin_txns", JSON.stringify(transactions)); } catch {}
  }, [transactions]);

  const addOrEdit = (form) => {
    if (editTxn) {
      setTransactions((t) => t.map((x) => x.id === editTxn.id ? { ...x, ...form } : x));
    } else {
      setTransactions((t) => [...t, { ...form, id: Date.now() }]);
    }
    setShowModal(false);
    setEditTxn(null);
  };

  const deleteTxn = (id) => setTransactions((t) => t.filter((x) => x.id !== id));

  const marTxns = useMemo(() => transactions.filter((t) => t.date.startsWith("2026-03")), [transactions]);
  const febTxns = useMemo(() => transactions.filter((t) => t.date.startsWith("2026-02")), [transactions]);
  const janTxns = useMemo(() => transactions.filter((t) => t.date.startsWith("2026-01")), [transactions]);

  const totalBalance = useMemo(() => transactions.reduce((s, t) => s + t.amount, 0), [transactions]);
  const marIncome = useMemo(() => marTxns.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0), [marTxns]);
  const marExpense = useMemo(() => Math.abs(marTxns.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0)), [marTxns]);

  const monthlyData = useMemo(() => [
    { label: "Jan", income: janTxns.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0), expense: Math.abs(janTxns.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0)) },
    { label: "Feb", income: febTxns.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0), expense: Math.abs(febTxns.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0)) },
    { label: "Mar", income: marTxns.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0), expense: Math.abs(marTxns.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0)) },
  ], [janTxns, febTxns, marTxns]);

  const catSpend = useMemo(() => {
    const map = {};
    marTxns.filter((t) => t.type === "expense").forEach((t) => {
      map[t.category] = (map[t.category] || 0) + Math.abs(t.amount);
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]).map(([cat, val]) => ({ cat, val, color: COLORS[cat] || "#6b7280" }));
  }, [marTxns]);

  const topCategory = catSpend[0];

  const balanceTrend = useMemo(() => {
    const sorted = [...transactions].sort((a, b) => a.date.localeCompare(b.date));
    let bal = 0;
    const pts = [];
    sorted.forEach((t, i) => {
      bal += t.amount;
      if (i % 3 === 0 || i === sorted.length - 1) {
        pts.push({ label: t.date.slice(5), value: bal });
      }
    });
    return pts;
  }, [transactions]);

  const filteredTxns = useMemo(() => {
    let list = [...transactions];
    if (search) list = list.filter((t) => t.description.toLowerCase().includes(search.toLowerCase()) || t.category.includes(search.toLowerCase()));
    if (filterType !== "all") list = list.filter((t) => t.type === filterType);
    if (filterCat !== "all") list = list.filter((t) => t.category === filterCat);
    list.sort((a, b) => {
      let av = a[sortKey], bv = b[sortKey];
      if (sortKey === "amount") { av = Math.abs(a.amount); bv = Math.abs(b.amount); }
      return sortDir === "desc" ? (bv > av ? 1 : -1) : (av > bv ? 1 : -1);
    });
    return list;
  }, [transactions, search, filterType, filterCat, sortKey, sortDir]);

  const categories = [...new Set(transactions.map((t) => t.category))];

const bg = "#f6fbf3";
const surface = "#ffffff";
const surface2 = "#ffffff";
const border = "#d9e8d3";
const text = "#1f3b2c";
const muted = "#6b8f71";
const accent = "#8dd66a";

  const navItems = [
    { id: "overview", label: "Overview", icon: "◈" },
    { id: "transactions", label: "Transactions", icon: "⊞" },
    { id: "insights", label: "Insights", icon: "◉" },
  ];

  const SummaryCard = ({ label, value, sub, color, icon }) => (
    <div style={{
      background: surface2, borderRadius: 14, padding: "18px 20px",
      border: `1px solid ${border}`,
      boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
      position: "relative",
      overflow: "hidden"
    }}>
      <div style={{ position: "absolute", top: 14, right: 16, fontSize: 22, opacity: 0.15 }}>{icon}</div>
      <p style={{ margin: "0 0 6px", fontSize: 11, color: muted, letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 600 }}>{label}</p>
      <p style={{ margin: 0, fontSize: 24, fontWeight: 800, color: color || text, fontFamily: "monospace", letterSpacing: "-0.02em" }}>{value}</p>
      {sub && <p style={{ margin: "4px 0 0", fontSize: 12, color: muted }}>{sub}</p>}
    </div>
  );

  return (
    <div
      style={{
        background: "linear-gradient(180deg, #f7fcf4 0%, #eef8e8 100%)",
        minHeight: "100vh",
        color: text,
        fontFamily: "'Segoe UI', system-ui, sans-serif"
      }}
    >   
       {showModal && (
        <Modal
          onClose={() => { setShowModal(false); setEditTxn(null); }}
          onSave={addOrEdit}
          initial={editTxn}
        />
      )}

      {/* Sidebar */}
      {/* Sidebar */}
{sidebarOpen && (
  <div
    style={{
      position: "fixed",
      top: 0,
      left: 0,
      bottom: 0,
      width: sidebarWidth,
      background: surface,
      borderRight: `1px solid ${border}`,
      display: "flex",
      flexDirection: "column",
      zIndex: 10,
      padding: "24px 0",
      transition: "all 0.3s ease"
    }}
  >
        <div style={{ padding: "0 20px 24px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>₹</div>
            <div>
              <p style={{ margin: 0, fontSize: 14, fontWeight: 800, color: text }}>FinTrack</p>
              <p style={{ margin: 0, fontSize: 10, color: muted }}>Personal Finance</p>
            </div>
          </div>
        </div>

        <div style={{ padding: "0 12px", flex: 1 }}>
          {navItems.map((n) => (
            <button key={n.id} onClick={() => setActiveTab(n.id)} style={{
              width: "100%", display: "flex", alignItems: "center", gap: 10,
              padding: "10px 12px", borderRadius: 10, border: "none",
              background: activeTab === n.id ? "#eef8e8" : "transparent",
              color: activeTab === n.id ? "#4d7c43" : muted,
              cursor: "pointer", fontSize: 13, fontWeight: activeTab === n.id ? 700 : 400,
              marginBottom: 4, textAlign: "left", transition: "all 0.15s"
            }}>
              <span style={{ fontSize: 15 }}>{n.icon}</span>
              {n.label}
              {activeTab === n.id && <div style={{ marginLeft: "auto", width: 5, height: 5, borderRadius: "50%", background: accent }} />}
            </button>
          ))}
        </div>

        <div style={{ padding: "16px 20px", borderTop: `1px solid ${border}` }}>
          <p style={{ margin: "0 0 6px", fontSize: 11, color: muted, textTransform: "uppercase", letterSpacing: "0.08em" }}>Role</p>
          <select value={role} onChange={(e) => setRole(e.target.value)} style={{
            width: "100%", padding: "7px 10px", background: surface2, border: `1px solid ${border}`,
            borderRadius: 8, color: text, fontSize: 12, cursor: "pointer"
          }}>
            <option value="admin">Admin</option>
            <option value="viewer">Viewer</option>
          </select>
          <p style={{ margin: "6px 0 0", fontSize: 10, color: muted }}>
            {role === "admin" ? "✏️ Can add/edit data" : "👁 View only"}
          </p>
        </div>
      </div>
      )}

<div
  style={{
    marginLeft: sidebarOpen ? sidebarWidth : 0,
    padding: 28,
    width: sidebarOpen
      ? `calc(100vw - ${sidebarWidth}px)`
      : "100vw",
    minHeight: "100vh",
    transition: "all 0.3s ease",
    boxSizing: "border-box"
  }}
>
  {/* Header */}
  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 28
    }}
  >
    {/* Left side */}
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      {/* Hamburger Button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        style={{
          border: "none",
          background: "#eef8e8",
          padding: "10px 14px",
          borderRadius: 10,
          cursor: "pointer",
          fontSize: 18,
          fontWeight: "bold"
        }}
      >
        ☰
      </button>

      {/* Heading */}
      <div>
        <h1
          style={{
            margin: 0,
            fontSize: 22,
            fontWeight: 800,
            color: text
          }}
        >
          {activeTab === "overview"
            ? "Dashboard Overview"
            : activeTab === "transactions"
            ? "Transactions"
            : "Insights"}
        </h1>

        <p
          style={{
            margin: "4px 0 0",
            fontSize: 13,
            color: muted
          }}
        >
          March 2026 · {role === "admin" ? "Admin" : "Viewer"} Mode
        </p>
      </div>
    </div>

    {/* Right Button */}
    {role === "admin" && activeTab === "transactions" && (
      <button
        onClick={() => {
          setEditTxn(null);
          setShowModal(true);
        }}
        style={{
          padding: "9px 18px",
          background: accent,
          border: "none",
          borderRadius: 10,
          color: "white",
          cursor: "pointer",
          fontSize: 13,
          fontWeight: 700,
          display: "flex",
          alignItems: "center",
          gap: 6
        }}
      >
        + Add Transaction
      </button>
    )}
  </div>

        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 14 }}>
              <SummaryCard label="Total Balance" value={formatCurrency(totalBalance)} sub="All time" color={totalBalance >= 0 ? COLORS.income : COLORS.expense} icon="◈" />
              <SummaryCard label="March Income" value={formatCurrency(marIncome)} sub="+vs last month" color={COLORS.income} icon="↑" />
              <SummaryCard label="March Expenses" value={formatCurrency(marExpense)} sub="This month" color={COLORS.expense} icon="↓" />
              <SummaryCard label="Net Savings" value={formatCurrency(marIncome - marExpense)} sub="March 2026" color={marIncome - marExpense >= 0 ? COLORS.income : COLORS.expense} icon="◎" />
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
                gap: 18
              }}
            >              
            {/* Balance Trend */}
              <div style={{ background: surface2, borderRadius: 14, padding: 20, border: `1px solid ${border}` }}>
                <p style={{ margin: "0 0 4px", fontSize: 13, fontWeight: 700, color: text }}>Balance Trend</p>
                <p style={{ margin: "0 0 16px", fontSize: 11, color: muted }}>Cumulative over time</p>
                <LineChart data={balanceTrend} height={120} color={accent} />
              </div>

              {/* Monthly Income vs Expense */}
              <div style={{ background: surface2, borderRadius: 14, padding: 20, border: `1px solid ${border}` }}>
                <p style={{ margin: "0 0 4px", fontSize: 13, fontWeight: 700, color: text }}>Monthly Comparison</p>
                <p style={{ margin: "0 0 16px", fontSize: 11, color: muted }}>Income vs Expenses</p>
                <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
                  <span style={{ fontSize: 11, color: muted, display: "flex", alignItems: "center", gap: 4 }}>
                    <span style={{ width: 8, height: 8, borderRadius: 2, background: COLORS.income, display: "inline-block" }} /> Income
                  </span>
                  <span style={{ fontSize: 11, color: muted, display: "flex", alignItems: "center", gap: 4 }}>
                    <span style={{ width: 8, height: 8, borderRadius: 2, background: COLORS.expense, display: "inline-block" }} /> Expense
                  </span>
                </div>
                <div style={{ display: "flex", gap: 16 }}>
                  {monthlyData.map((m) => {
                    const maxVal = Math.max(...monthlyData.map(d => Math.max(d.income, d.expense)), 1);
                    return (
                      <div key={m.label} style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4, alignItems: "center" }}>
                        <div style={{ width: "100%", height: 100, display: "flex", gap: 4, alignItems: "flex-end" }}>
                          <div style={{ flex: 1, height: `${(m.income / maxVal) * 100}%`, background: COLORS.income, borderRadius: "3px 3px 0 0", minHeight: 3 }} />
                          <div style={{ flex: 1, height: `${(m.expense / maxVal) * 100}%`, background: COLORS.expense, borderRadius: "3px 3px 0 0", minHeight: 3 }} />
                        </div>
                        <span style={{ fontSize: 11, color: muted }}>{m.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Spending Breakdown */}
            <div style={{ background: surface2, borderRadius: 14, padding: 20, border: `1px solid ${border}` }}>
              <p style={{ margin: "0 0 4px", fontSize: 13, fontWeight: 700, color: text }}>Spending Breakdown</p>
              <p style={{ margin: "0 0 18px", fontSize: 11, color: muted }}>March 2026 by category</p>
              {catSpend.length === 0 ? (
                <p style={{ color: muted, fontSize: 13 }}>No expense data for this month.</p>
              ) : (
                <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
                  <DonutChart data={catSpend.map(c => ({ value: c.val, color: c.color }))} size={130} />
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
                    {catSpend.slice(0, 6).map((c) => {
                      const total = catSpend.reduce((s, x) => s + x.val, 0);
                      const pct = ((c.val / total) * 100).toFixed(1);
                      return (
                        <div key={c.cat} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <div style={{ width: 10, height: 10, borderRadius: 2, background: c.color, flexShrink: 0 }} />
                          <span style={{ fontSize: 12, color: text, flex: 1, textTransform: "capitalize" }}>{c.cat}</span>
                          <div style={{ width: 80, height: 5, background: border, borderRadius: 3 }}>
                            <div style={{ width: `${pct}%`, height: "100%", background: c.color, borderRadius: 3 }} />
                          </div>
                          <span style={{ fontSize: 11, color: muted, minWidth: 36, textAlign: "right" }}>{pct}%</span>
                          <span style={{ fontSize: 12, color: text, minWidth: 55, textAlign: "right", fontFamily: "monospace" }}>{formatCurrency(c.val)}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TRANSACTIONS TAB */}
        {activeTab === "transactions" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* Filters */}
            <div style={{
              background: surface2, borderRadius: 12, padding: "14px 16px",
              border: `1px solid ${border}`, display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center"
            }}>
              <input
                placeholder="🔍 Search transactions..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                  flex: "1 1 180px", padding: "8px 12px", background: bg, border: `1px solid ${border}`,
                  borderRadius: 8, color: text, fontSize: 13
                }}
              />
              <select value={filterType} onChange={(e) => setFilterType(e.target.value)}
                style={{ padding: "8px 12px", background: bg, border: `1px solid ${border}`, borderRadius: 8, color: text, fontSize: 13 }}>
                <option value="all">All Types</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
              <select value={filterCat} onChange={(e) => setFilterCat(e.target.value)}
                style={{ padding: "8px 12px", background: bg, border: `1px solid ${border}`, borderRadius: 8, color: text, fontSize: 13 }}>
                <option value="all">All Categories</option>
                {categories.map((c) => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
              </select>
              <select value={`${sortKey}-${sortDir}`} onChange={(e) => {
                const [k, d] = e.target.value.split("-");
                setSortKey(k); setSortDir(d);
              }} style={{ padding: "8px 12px", background: bg, border: `1px solid ${border}`, borderRadius: 8, color: text, fontSize: 13 }}>
                <option value="date-desc">Date: Newest</option>
                <option value="date-asc">Date: Oldest</option>
                <option value="amount-desc">Amount: High</option>
                <option value="amount-asc">Amount: Low</option>
              </select>
              <span style={{ marginLeft: "auto", fontSize: 12, color: muted }}>{filteredTxns.length} results</span>
            </div>

            {/* Table */}
            <div style={{ background: surface2, borderRadius: 12, border: `1px solid ${border}`, overflow: "hidden" }}>
              {filteredTxns.length === 0 ? (
                <div style={{ padding: 40, textAlign: "center", color: muted }}>
                  <div style={{ fontSize: 32, marginBottom: 8 }}>◎</div>
                  <p style={{ margin: 0 }}>No transactions found</p>
                </div>
              ) : (
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                      <tr style={{ borderBottom: `1px solid ${border}` }}>
                        {["Date", "Description", "Category", "Type", "Amount", ...(role === "admin" ? ["Actions"] : [])].map((h) => (
                          <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: 11, color: muted, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filteredTxns.map((t, i) => (
                        <tr key={t.id} style={{
                          borderBottom: i < filteredTxns.length - 1 ? `1px solid ${border}22` : "none",
                          transition: "background 0.1s"
                        }}
                          onMouseEnter={(e) => e.currentTarget.style.background = surface + "80"}
                          onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                        >
                          <td style={{ padding: "12px 16px", fontSize: 12, color: muted, whiteSpace: "nowrap" }}>{t.date}</td>
                          <td style={{ padding: "12px 16px", fontSize: 13, color: text }}>{t.description}</td>
                          <td style={{ padding: "12px 16px" }}><Badge label={t.category} color={COLORS[t.category] || "#6b7280"} /></td>
                          <td style={{ padding: "12px 16px" }}><Badge label={t.type} color={t.type === "income" ? COLORS.income : COLORS.expense} /></td>
                          <td style={{ padding: "12px 16px", fontSize: 13, fontWeight: 700, color: t.amount >= 0 ? COLORS.income : COLORS.expense, fontFamily: "monospace" }}>
                            {t.amount >= 0 ? "+" : "-"}{formatFull(t.amount)}
                          </td>
                          {role === "admin" && (
                            <td style={{ padding: "12px 16px" }}>
                              <div style={{ display: "flex", gap: 8 }}>
                                <button onClick={() => { setEditTxn(t); setShowModal(true); }} style={{
                                  padding: "4px 10px", background: "transparent", border: `1px solid ${border}`,
                                  borderRadius: 6, color: muted, cursor: "pointer", fontSize: 11
                                }}>Edit</button>
                                <button onClick={() => deleteTxn(t.id)} style={{
                                  padding: "4px 10px", background: "transparent", border: `1px solid ${COLORS.expense}44`,
                                  borderRadius: 6, color: COLORS.expense, cursor: "pointer", fontSize: 11
                                }}>Delete</button>
                              </div>
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Export (admin only) */}
            {role === "admin" && (
              <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
                {["CSV", "JSON"].map((fmt) => (
                  <button key={fmt} onClick={() => {
                    let content, type, ext;
                    if (fmt === "CSV") {
                      const headers = "Date,Description,Category,Type,Amount";
                      const rows = filteredTxns.map(t => `${t.date},${t.description},${t.category},${t.type},${t.amount}`);
                      content = [headers, ...rows].join("\n");
                      type = "text/csv"; ext = "csv";
                    } else {
                      content = JSON.stringify(filteredTxns, null, 2);
                      type = "application/json"; ext = "json";
                    }
                    const a = document.createElement("a");
                    a.href = URL.createObjectURL(new Blob([content], { type }));
                    a.download = `transactions.${ext}`;
                    a.click();
                  }} style={{
                    padding: "8px 14px", background: "transparent", border: `1px solid ${border}`,
                    borderRadius: 8, color: muted, cursor: "pointer", fontSize: 12
                  }}>Export {fmt}</button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* INSIGHTS TAB */}
        {activeTab === "insights" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14 }}>
              {topCategory && (
                <div style={{ background: surface2, borderRadius: 14, padding: 20, border: `1px solid ${topCategory.color}44` }}>
                  <p style={{ margin: "0 0 4px", fontSize: 11, color: muted, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>Top Spend Category</p>
                  <p style={{ margin: "0 0 6px", fontSize: 22, fontWeight: 800, color: topCategory.color, textTransform: "capitalize" }}>{topCategory.cat}</p>
                  <p style={{ margin: 0, fontSize: 13, color: muted }}>{formatFull(topCategory.val)} this month</p>
                </div>
              )}
              <div style={{ background: surface2, borderRadius: 14, padding: 20, border: `1px solid ${border}` }}>
                <p style={{ margin: "0 0 4px", fontSize: 11, color: muted, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>Savings Rate</p>
                <p style={{ margin: "0 0 6px", fontSize: 22, fontWeight: 800, color: accent }}>
                  {marIncome > 0 ? ((((marIncome - marExpense) / marIncome) * 100)).toFixed(1) : "0"}%
                </p>
                <p style={{ margin: 0, fontSize: 13, color: muted }}>of March income saved</p>
              </div>
              <div style={{ background: surface2, borderRadius: 14, padding: 20, border: `1px solid ${border}` }}>
                <p style={{ margin: "0 0 4px", fontSize: 11, color: muted, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>Avg Daily Spend</p>
                <p style={{ margin: "0 0 6px", fontSize: 22, fontWeight: 800, color: text }}>
                  {formatCurrency(Math.round(marExpense / 31))}
                </p>
                <p style={{ margin: 0, fontSize: 13, color: muted }}>per day in March</p>
              </div>
              <div style={{ background: surface2, borderRadius: 14, padding: 20, border: `1px solid ${border}` }}>
                <p style={{ margin: "0 0 4px", fontSize: 11, color: muted, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>Transactions</p>
                <p style={{ margin: "0 0 6px", fontSize: 22, fontWeight: 800, color: text }}>{marTxns.length}</p>
                <p style={{ margin: 0, fontSize: 13, color: muted }}>in March 2026</p>
              </div>
            </div>

            {/* Monthly comparison table */}
            <div style={{ background: surface2, borderRadius: 14, padding: 20, border: `1px solid ${border}` }}>
              <p style={{ margin: "0 0 16px", fontSize: 13, fontWeight: 700, color: text }}>Monthly Comparison</p>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ borderBottom: `1px solid ${border}` }}>
                    {["Month", "Income", "Expenses", "Net", "Savings %"].map((h) => (
                      <th key={h} style={{ padding: "8px 12px", textAlign: h === "Month" ? "left" : "right", fontSize: 11, color: muted, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {monthlyData.map((m) => {
                    const net = m.income - m.expense;
                    const pct = m.income > 0 ? ((net / m.income) * 100).toFixed(1) : "0";
                    return (
                      <tr key={m.label} style={{ borderBottom: `1px solid ${border}22` }}>
                        <td style={{ padding: "10px 12px", fontSize: 13, fontWeight: 600, color: text }}>{m.label} 2026</td>
                        <td style={{ padding: "10px 12px", fontSize: 13, color: COLORS.income, textAlign: "right", fontFamily: "monospace" }}>{formatFull(m.income)}</td>
                        <td style={{ padding: "10px 12px", fontSize: 13, color: COLORS.expense, textAlign: "right", fontFamily: "monospace" }}>{formatFull(m.expense)}</td>
                        <td style={{ padding: "10px 12px", fontSize: 13, color: net >= 0 ? COLORS.income : COLORS.expense, textAlign: "right", fontFamily: "monospace", fontWeight: 700 }}>
                          {net >= 0 ? "+" : "-"}{formatFull(net)}
                        </td>
                        <td style={{ padding: "10px 12px", fontSize: 13, color: parseFloat(pct) >= 20 ? COLORS.income : COLORS.expense, textAlign: "right", fontWeight: 700 }}>{pct}%</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Category spending bars */}
            <div style={{ background: surface2, borderRadius: 14, padding: 20, border: `1px solid ${border}` }}>
              <p style={{ margin: "0 0 16px", fontSize: 13, fontWeight: 700, color: text }}>Spending by Category — March</p>
              {catSpend.length === 0 ? (
                <p style={{ color: muted, fontSize: 13 }}>No data available.</p>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {catSpend.map((c) => {
                    const pct = (c.val / catSpend[0].val) * 100;
                    return (
                      <div key={c.cat} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <span style={{ fontSize: 12, color: text, width: 90, textTransform: "capitalize", flexShrink: 0 }}>{c.cat}</span>
                        <div style={{ flex: 1, height: 8, background: border, borderRadius: 4 }}>
                          <div style={{ width: `${pct}%`, height: "100%", background: c.color, borderRadius: 4, transition: "width 0.5s ease" }} />
                        </div>
                        <span style={{ fontSize: 12, color: muted, minWidth: 60, textAlign: "right", fontFamily: "monospace" }}>{formatCurrency(c.val)}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Key Observations */}
            <div style={{ background: surface2, borderRadius: 14, padding: 20, border: `1px solid ${border}` }}>
              <p style={{ margin: "0 0 14px", fontSize: 13, fontWeight: 700, color: text }}>Key Observations</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  { icon: "◈", color: COLORS.income, text: `March net savings: ${formatFull(marIncome - marExpense)} (${marIncome > 0 ? (((marIncome - marExpense) / marIncome) * 100).toFixed(1) : 0}% rate)` },
                  { icon: "▲", color: COLORS.expense, text: topCategory ? `Highest spend: ${topCategory.cat} at ${formatFull(topCategory.val)}` : "No expense data" },
                  { icon: "◉", color: accent, text: `March income vs Feb: ${formatCurrency(monthlyData[2]?.income - monthlyData[1]?.income || 0)} change` },
                  { icon: "◎", color: COLORS.income, text: `${marTxns.filter(t => t.type === "income").length} income sources vs ${marTxns.filter(t => t.type === "expense").length} expense transactions` },
                ].map((obs, i) => (
                  <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <span style={{ fontSize: 14, color: obs.color, marginTop: 1, flexShrink: 0 }}>{obs.icon}</span>
                    <p style={{ margin: 0, fontSize: 13, color: muted, lineHeight: 1.6 }}>{obs.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
