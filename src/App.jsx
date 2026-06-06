import React, { useState, useEffect, useRef } from "react";
import "./App.css";

// SVG Icon Components for Sidebar & Actions
const IconOverview = () => (
  <svg className="nav-item-icon" viewBox="0 0 24 24">
    <rect x="3" y="3" width="7" height="9" rx="1" />
    <rect x="14" y="3" width="7" height="5" rx="1" />
    <rect x="14" y="12" width="7" height="9" rx="1" />
    <rect x="3" y="16" width="7" height="5" rx="1" />
  </svg>
);

const IconKeys = () => (
  <svg className="nav-item-icon" viewBox="0 0 24 24">
    <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />
  </svg>
);

const IconBilling = () => (
  <svg className="nav-item-icon" viewBox="0 0 24 24">
    <rect x="2" y="5" width="20" height="14" rx="2" />
    <line x1="2" y1="10" x2="22" y2="10" />
  </svg>
);

const IconCopy = () => (
  <svg className="btn-action-icon" viewBox="0 0 24 24">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);

const IconDelete = () => (
  <svg className="btn-action-icon" viewBox="0 0 24 24">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    <line x1="10" y1="11" x2="10" y2="17" />
    <line x1="14" y1="11" x2="14" y2="17" />
  </svg>
);

const IconCheck = () => (
  <svg className="feature-check" viewBox="0 0 24 24">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

function App() {
  const [activeTab, setActiveTab] = useState("overview");
  const [plan, setPlan] = useState("Pro"); // "Starter", "Pro", "Enterprise"
  const [toastMessage, setToastMessage] = useState("");
  const [newKeyName, setNewKeyName] = useState("");
  const [apiKeys, setApiKeys] = useState([
    {
      id: "1",
      name: "Production Client App",
      key: "di_live_4f9a0c1e8d72810e9f1",
      created: "2026-05-12",
      status: "active",
      usage: 74210,
    },
    {
      id: "2",
      name: "Staging Server Backend",
      key: "di_live_9e2b8a7f1c65432d880",
      created: "2026-06-01",
      status: "active",
      usage: 12050,
    },
  ]);

  // Console Log State Simulator
  const [logs, setLogs] = useState([
    "[09:15:02] Initializing DevInsights SaaS dashboard v1.0.0...",
    "[09:15:04] Authentication handshake successful.",
    "[09:15:05] Server CPU load: 24% | Memory: 42% used.",
    "[09:15:10] Database connection Pool size: 10 (idle: 8).",
    "[09:15:15] API ping: 42ms (latency stable).",
  ]);

  const consoleEndRef = useRef(null);

  // Auto Scroll Console
  useEffect(() => {
    if (
      consoleEndRef.current &&
      typeof consoleEndRef.current.scrollIntoView === "function"
    ) {
      consoleEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [logs]);

  // Simulate incoming live telemetry logs
  useEffect(() => {
    const logInterval = setInterval(() => {
      const messages = [
        `[${new Date().toLocaleTimeString()}] HTTP/2 GET /v1/telemetry 200 OK - 42ms`,
        `[${new Date().toLocaleTimeString()}] API traffic flow load check: Stable.`,
        `[${new Date().toLocaleTimeString()}] Health check: OK (region: us-east-1)`,
        `[${new Date().toLocaleTimeString()}] Ingest client token: Verified successfully.`,
        `[${new Date().toLocaleTimeString()}] Garbage Collection cycle: Cleaned 12MB.`,
        `[${new Date().toLocaleTimeString()}] Cache hit ratio: 94.2%`,
      ];
      const randomMsg = messages[Math.floor(Math.random() * messages.length)];
      setLogs((prevLogs) => [...prevLogs.slice(-12), randomMsg]);
    }, 4000);

    return () => clearInterval(logInterval);
  }, []);

  // Display Toast Notification Helper
  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(""), 3000);
  };

  // Generate API Key
  const handleCreateKey = (e) => {
    e.preventDefault();
    if (!newKeyName.trim()) return;

    const randomHex = Array.from({ length: 20 }, () =>
      Math.floor(Math.random() * 16).toString(16)
    ).join("");
    const newKeyObj = {
      id: Date.now().toString(),
      name: newKeyName,
      key: `di_live_${randomHex}`,
      created: new Date().toISOString().split("T")[0],
      status: "active",
      usage: 0,
    };

    setApiKeys([...apiKeys, newKeyObj]);
    setNewKeyName("");
    showToast(`API Key "${newKeyName}" successfully generated!`);
  };

  // Delete/Revoke API Key
  const handleRevokeKey = (id, name) => {
    setApiKeys(apiKeys.filter((k) => k.id !== id));
    showToast(`API Key "${name}" has been revoked.`);
  };

  // Copy Key to Clipboard
  const handleCopyKey = (keyText) => {
    navigator.clipboard.writeText(keyText);
    showToast("API Key copied to clipboard!");
  };

  // Calculate usage percentages based on pricing tiers
  const getUsageConfig = () => {
    const totalUsage = apiKeys.reduce((acc, k) => acc + k.usage, 0) + 86260;
    let limit = 100000;
    if (plan === "Starter") {
      limit = 10000;
    } else if (plan === "Enterprise") {
      limit = 10000000;
    }
    const percent = Math.min((totalUsage / limit) * 100, 100);
    return { totalUsage, limit, percent };
  };

  const usageStats = getUsageConfig();

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div className="logo-section">
          <svg className="logo-icon" viewBox="0 0 24 24">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
          <span className="logo-text">DevInsights</span>
        </div>

        <nav className="nav-menu">
          <button
            className={`nav-item ${activeTab === "overview" ? "active" : ""}`}
            onClick={() => setActiveTab("overview")}
          >
            <IconOverview />
            Overview
          </button>
          <button
            className={`nav-item ${activeTab === "apikeys" ? "active" : ""}`}
            onClick={() => setActiveTab("apikeys")}
          >
            <IconKeys />
            API Keys
          </button>
          <button
            className={`nav-item ${activeTab === "billing" ? "active" : ""}`}
            onClick={() => setActiveTab("billing")}
          >
            <IconBilling />
            Billing & Plans
          </button>
        </nav>

        {/* Sidebar Quota Monitor */}
        <div className="sidebar-footer">
          <div className="usage-mini">
            Monthly Quota ({plan})
          </div>
          <div className="usage-bar">
            <div
              className="usage-progress"
              style={{ width: `${usageStats.percent}%` }}
            />
          </div>
          <div className="usage-mini" style={{ color: "var(--text-main)" }}>
            {usageStats.totalUsage.toLocaleString()} /{" "}
            {plan === "Enterprise" ? "10M" : usageStats.limit.toLocaleString()} reqs
          </div>
        </div>
      </aside>

      {/* Main Panel Content */}
      <main className="main-content">
        {/* Top Header */}
        <header className="header">
          <h1 className="header-title">
            {activeTab === "overview" && "Operations Overview"}
            {activeTab === "apikeys" && "API Key Management"}
            {activeTab === "billing" && "Subscription & Invoicing"}
          </h1>
          <div className="header-actions">
            <div className="status-badge">
              <span className="status-dot" />
              All Systems Operational
            </div>
            <div className="user-profile">
              <div className="user-avatar">AB</div>
              <span>arunb-lab</span>
            </div>
          </div>
        </header>

        {/* Dashboard Views */}
        <div className="view-area">
          {/* Tab 1: Overview */}
          {activeTab === "overview" && (
            <div className="animate-slide">
              {/* KPIs Grid */}
              <div className="grid-kpis">
                <div className="kpi-card">
                  <div className="kpi-header">
                    <span className="kpi-title">Monthly Recurrent Revenue</span>
                    <svg className="kpi-icon" viewBox="0 0 24 24">
                      <line x1="12" y1="1" x2="12" y2="23" />
                      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                    </svg>
                  </div>
                  <span className="kpi-value">$14,245</span>
                  <div className="kpi-meta">
                    <span className="meta-up">▲ +12.4%</span>
                    <span style={{ color: "var(--text-dim)" }}>vs last month</span>
                  </div>
                </div>

                <div className="kpi-card">
                  <div className="kpi-header">
                    <span className="kpi-title">API Response Latency</span>
                    <svg className="kpi-icon" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </div>
                  <span className="kpi-value">42.1 ms</span>
                  <div className="kpi-meta">
                    <span className="meta-up">▼ -3.2 ms</span>
                    <span style={{ color: "var(--text-dim)" }}>average</span>
                  </div>
                </div>

                <div className="kpi-card">
                  <div className="kpi-header">
                    <span className="kpi-title">Total Active Keys</span>
                    <svg className="kpi-icon" viewBox="0 0 24 24">
                      <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3" />
                    </svg>
                  </div>
                  <span className="kpi-value">{apiKeys.length}</span>
                  <div className="kpi-meta">
                    <span style={{ color: "var(--color-primary)" }}>Active</span>
                    <span style={{ color: "var(--text-dim)" }}>key endpoints</span>
                  </div>
                </div>

                <div className="kpi-card">
                  <div className="kpi-header">
                    <span className="kpi-title">Server CPU Load</span>
                    <svg className="kpi-icon" viewBox="0 0 24 24">
                      <rect x="2" y="2" width="20" height="20" rx="4" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </div>
                  <span className="kpi-value">24%</span>
                  <div className="kpi-meta">
                    <span className="meta-up">● Nominal</span>
                    <span style={{ color: "var(--text-dim)" }}>health load</span>
                  </div>
                </div>
              </div>

              {/* Analytics & Latency Console */}
              <div className="grid-analytics">
                <div className="chart-card">
                  <div className="chart-title">
                    <span>API Traffic Waveform (Last 24h)</span>
                    <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                      Real-time updates
                    </span>
                  </div>
                  <div className="chart-container">
                    <svg
                      width="100%"
                      height="100%"
                      viewBox="0 0 500 200"
                      preserveAspectRatio="none"
                    >
                      <defs>
                        <linearGradient
                          id="chart-gradient"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="var(--color-primary)"
                            stopOpacity="0.4"
                          />
                          <stop
                            offset="100%"
                            stopColor="var(--color-primary)"
                            stopOpacity="0.0"
                          />
                        </linearGradient>
                      </defs>
                      {/* Grid Lines */}
                      <line className="grid-line" x1="0" y1="50" x2="500" y2="50" />
                      <line className="grid-line" x1="0" y1="100" x2="500" y2="100" />
                      <line className="grid-line" x1="0" y1="150" x2="500" y2="150" />
                      
                      {/* Wave Fill Area */}
                      <path
                        className="chart-area"
                        d="M 0 200 L 0 120 Q 80 80 150 140 T 300 70 T 420 110 T 500 50 L 500 200 Z"
                      />
                      
                      {/* Wave Line */}
                      <path
                        className="chart-line"
                        d="M 0 120 Q 80 80 150 140 T 300 70 T 420 110 T 500 50"
                      />
                      
                      {/* Animated Node Circle */}
                      <circle
                        cx="500"
                        cy="50"
                        r="6"
                        fill="var(--color-primary)"
                        filter="drop-shadow(0 0 8px #00d2ff)"
                      />
                    </svg>
                  </div>
                </div>

                {/* Operations Terminal Console */}
                <div className="console-card">
                  <div className="console-header">
                    <div className="console-dots">
                      <span className="console-dot" />
                      <span className="console-dot" />
                      <span className="console-dot" />
                    </div>
                    <span className="console-title">Live Server Log Stream</span>
                  </div>
                  <div className="console-terminal">
                    {logs.map((log, idx) => (
                      <div key={idx} className="animate-fade">
                        {log}
                      </div>
                    ))}
                    <div ref={consoleEndRef} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: API Keys Management */}
          {activeTab === "apikeys" && (
            <div className="card-wide animate-slide">
              <div className="chart-title">
                <span>Create New API Key</span>
              </div>
              <form onSubmit={handleCreateKey} className="api-form">
                <input
                  type="text"
                  className="input-glow"
                  placeholder="e.g. Production Frontend App"
                  value={newKeyName}
                  onChange={(e) => setNewKeyName(e.target.value)}
                />
                <button type="submit" className="btn-primary">
                  Generate Key
                </button>
              </form>

              <div className="keys-table-container">
                <table className="keys-table">
                  <thead>
                    <tr>
                      <th>Key Description</th>
                      <th>Token Prefix</th>
                      <th>Created Date</th>
                      <th>Total Requests</th>
                      <th>Status</th>
                      <th style={{ textAlign: "right" }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {apiKeys.map((k) => (
                      <tr key={k.id}>
                        <td><strong>{k.name}</strong></td>
                        <td>
                          <span className="key-code">
                            {k.key.substring(0, 15)}...
                          </span>
                        </td>
                        <td>{k.created}</td>
                        <td>{k.usage.toLocaleString()}</td>
                        <td>
                          <span className="status-indicator active">
                            <span className="status-dot-mini" />
                            Active
                          </span>
                        </td>
                        <td style={{ textAlign: "right" }}>
                          <button
                            className="btn-action"
                            title="Copy Key"
                            onClick={() => handleCopyKey(k.key)}
                          >
                            <IconCopy />
                          </button>
                          <button
                            className="btn-action delete"
                            title="Revoke Key"
                            onClick={() => handleRevokeKey(k.id, k.name)}
                          >
                            <IconDelete />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Tab 3: Billing & Plans */}
          {activeTab === "billing" && (
            <div className="animate-slide">
              {/* Current active plan status */}
              <div className="current-plan-card">
                <div className="plan-info">
                  <span className="plan-tag">Active Subscription</span>
                  <span className="plan-title">Developer {plan} Plan</span>
                  <span className="plan-desc">
                    Usage billing renews on June 30, 2026. Custom telemetry is enabled.
                  </span>
                </div>
                <div className="usage-large">
                  <div className="usage-large-header">
                    <span>Usage Limit</span>
                    <span>
                      {Math.round(usageStats.percent)}% Used
                    </span>
                  </div>
                  <div className="usage-bar-large">
                    <div
                      className="usage-progress-large"
                      style={{ width: `${usageStats.percent}%` }}
                    />
                  </div>
                  <div className="usage-large-header" style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                    <span>{usageStats.totalUsage.toLocaleString()} requests</span>
                    <span>{plan === "Enterprise" ? "Unlimited" : usageStats.limit.toLocaleString()} max</span>
                  </div>
                </div>
              </div>

              {/* Pricing Cards selection */}
              <div className="billing-grid">
                <div className={`pricing-card ${plan === "Starter" ? "active" : ""}`}>
                  {plan === "Starter" && <span className="active-plan-badge">Active</span>}
                  <div className="pricing-header">
                    <span className="pricing-tier">Starter</span>
                    <span className="pricing-cost">$0</span>
                    <span className="pricing-period">Free Forever</span>
                  </div>
                  <div className="pricing-features">
                    <div className="feature-item">
                      <IconCheck />
                      Up to 10,000 monthly reqs
                    </div>
                    <div className="feature-item">
                      <IconCheck />
                      Max 2 API keys
                    </div>
                    <div className="feature-item">
                      <IconCheck />
                      Standard latency tracking
                    </div>
                  </div>
                  <button
                    className="btn-pricing"
                    disabled={plan === "Starter"}
                    onClick={() => {
                      setPlan("Starter");
                      showToast("Subscription plans downgraded to Starter.");
                    }}
                  >
                    {plan === "Starter" ? "Current Plan" : "Downgrade"}
                  </button>
                </div>

                <div className={`pricing-card premium ${plan === "Pro" ? "active" : ""}`}>
                  {plan === "Pro" && <span className="active-plan-badge">Active</span>}
                  <div className="pricing-header">
                    <span className="pricing-tier">Developer Pro</span>
                    <span className="pricing-cost">$29</span>
                    <span className="pricing-period">Per month</span>
                  </div>
                  <div className="pricing-features">
                    <div className="feature-item">
                      <IconCheck />
                      Up to 100,000 monthly reqs
                    </div>
                    <div className="feature-item">
                      <IconCheck />
                      Unlimited API Keys
                    </div>
                    <div className="feature-item">
                      <IconCheck />
                      Real-time log console
                    </div>
                    <div className="feature-item">
                      <IconCheck />
                      Email & ticket support
                    </div>
                  </div>
                  <button
                    className="btn-pricing"
                    disabled={plan === "Pro"}
                    onClick={() => {
                      setPlan("Pro");
                      showToast("Subscription plans switched to Developer Pro.");
                    }}
                  >
                    {plan === "Pro" ? "Current Plan" : "Downgrade / Select"}
                  </button>
                </div>

                <div className={`pricing-card ${plan === "Enterprise" ? "active" : ""}`}>
                  {plan === "Enterprise" && <span className="active-plan-badge">Active</span>}
                  <div className="pricing-header">
                    <span className="pricing-tier">Enterprise</span>
                    <span className="pricing-cost">$199</span>
                    <span className="pricing-period">Per month</span>
                  </div>
                  <div className="pricing-features">
                    <div className="feature-item">
                      <IconCheck />
                      Up to 10,000,000 reqs
                    </div>
                    <div className="feature-item">
                      <IconCheck />
                      Premium dedicated clusters
                    </div>
                    <div className="feature-item">
                      <IconCheck />
                      SLA guaranteed uptime
                    </div>
                    <div className="feature-item">
                      <IconCheck />
                      24/7 dedicated support team
                    </div>
                  </div>
                  <button
                    className="btn-pricing"
                    disabled={plan === "Enterprise"}
                    onClick={() => {
                      setPlan("Enterprise");
                      showToast("Upgraded to Enterprise successfully!");
                    }}
                  >
                    {plan === "Enterprise" ? "Current Plan" : "Upgrade Plan"}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Toast Notifications popup overlay */}
      {toastMessage && (
        <div className="toast animate-fade">
          <span className="toast-success-dot" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default App;
