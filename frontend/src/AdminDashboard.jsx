
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

const API_URL = "http://localhost:5000";

function AdminDashboard() {
  const navigate = useNavigate();

  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [auditRecords, setAuditRecords] = useState([]);
  const [auditLoading, setAuditLoading] = useState(false);
  const [auditError, setAuditError] = useState("");
  const [showAuditHistory, setShowAuditHistory] = useState(false);

  const token = sessionStorage.getItem("fundoraAdminToken");
  const adminEmail = sessionStorage.getItem("fundoraAdminEmail");

  const logout = () => {
    sessionStorage.removeItem("fundoraAdminToken");
    sessionStorage.removeItem("fundoraAdminEmail");
    navigate("/admin/login", { replace: true });
  };

  const request = async (url, options = {}) => {
    const response = await fetch(`${API_URL}${url}`, {
      ...options,
      headers: {
        ...(options.headers || {}),
        Authorization: `Bearer ${token}`
      }
    });

    const data = await response.json();

    if (response.status === 401 || response.status === 403) {
      logout();
      throw new Error("Your admin session expired. Please log in again.");
    }

    if (!response.ok) {
      throw new Error(data.message || "Request failed.");
    }

    return data;
  };

  const fetchOpportunities = async () => {
    setLoading(true);
    setError("");

    try {
      const data = await request("/api/admin/funding");

      setOpportunities(data.opportunities || []);
    } catch (err) {
      setError(err.message || "Unable to load funding records.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token) {
      navigate("/admin/login", { replace: true });
      return;
    }

    fetchOpportunities();
  }, []);

  const counts = useMemo(() => ({
    total: opportunities.length,
    pending: opportunities.filter(
      (item) => item.verificationStatus === "Pending"
    ).length,
    verified: opportunities.filter(
      (item) => item.verificationStatus === "Verified"
    ).length,
    expired: opportunities.filter(
      (item) => item.verificationStatus === "Expired"
    ).length
  }), [opportunities]);

  const filtered = useMemo(() => {
    return opportunities.filter((item) => {
      const matchesStatus =
        filter === "All" ||
        item.verificationStatus === filter;

      const text = [
        item.name,
        item.provider,
        item.type
      ].join(" ").toLowerCase();

      const matchesSearch = text.includes(search.toLowerCase());

      return matchesStatus && matchesSearch;
    });
  }, [opportunities, filter, search]);

  const updateVerification = async () => {
    if (!selected) return;

    if (!selected.verificationNotes?.trim()) {
      setNotice("Please enter verification notes before saving.");
      return;
    }

    setSaving(true);
    setNotice("");

    try {
      const data = await request(
        `/api/admin/funding/${selected._id}/verification`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            verificationStatus: selected.verificationStatus,
            applicationStatus: selected.applicationStatus,
            verificationNotes: selected.verificationNotes
          })
        }
      );

      setOpportunities((previous) =>
        previous.map((item) =>
          item._id === data.opportunity._id
            ? data.opportunity
            : item
        )
      );

      setSelected(null);
      setNotice("Funding record updated successfully.");
    } catch (err) {
      setNotice(err.message || "Unable to update record.");
    } finally {
      setSaving(false);
    }
  };

  const openReview = (item) => {
    setNotice("");
    setSelected({ ...item });
    setAuditRecords([]);
    setAuditError("");
    setShowAuditHistory(false);
  };

  const fetchAuditHistory = async () => {
    if (!selected?._id) return;

    setAuditLoading(true);
    setAuditError("");
    setShowAuditHistory(true);

    try {
      const data = await request(
        `/api/admin/funding/${selected._id}/audit`
      );

      setAuditRecords(data.audits || []);
    } catch (err) {
      setAuditError(err.message || "Unable to load audit history.");
    } finally {
      setAuditLoading(false);
    }
  };

  const formatAuditDate = (value) => {
    if (!value) return "Date unavailable";

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "Date unavailable";

    return date.toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short"
    });
  };

  return (
    <div className="admin-dashboard">

      {/* SIDEBAR */}

      <aside className="admin-sidebar">
        <div className="dashboard-brand">
          <div className="dashboard-logo">F</div>
          <div>
            <h2>FUNDORA<span>AI</span></h2>
            <p>ADMIN CONTROL</p>
          </div>
        </div>

        <div className="sidebar-section-label">
          WORKSPACE
        </div>

        <button className="sidebar-link active">
          <span>◈</span>
          Overview
        </button>

        <button
          className="sidebar-link"
          onClick={() => {
            setFilter("Pending");
            setSelected(null);
          }}
        >
          <span>◷</span>
          Verification Queue
          <span className="sidebar-count">{counts.pending}</span>
        </button>

        <button
          className="sidebar-link"
          onClick={() => setFilter("Verified")}
        >
          <span>✦</span>
          Verified Records
        </button>

        <div className="sidebar-bottom">
          <div className="admin-user">
            <div className="admin-avatar">A</div>
            <div>
              <strong>Administrator</strong>
              <span>{adminEmail}</span>
            </div>
          </div>

          <button className="admin-logout" onClick={logout}>
            ↗ Sign Out
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}

      <main className="admin-main">

        <header className="dashboard-header">
          <div>
            <span className="dashboard-eyebrow">
              FUNDORA AI / ADMINISTRATION
            </span>
            <h1>Control Centre</h1>
            <p>
              Manage and verify startup funding opportunities.
            </p>
          </div>

          <button
            className="dashboard-refresh"
            onClick={fetchOpportunities}
            disabled={loading}
          >
            ↻ Refresh Data
          </button>
        </header>

        {/* OVERVIEW CARDS */}

        <section className="admin-overview">
          <div className="overview-card">
            <span>Total Opportunities</span>
            <h2>{counts.total}</h2>
            <small>Active database records</small>
          </div>

          <div className="overview-card pending-card">
            <span>Pending Verification</span>
            <h2>{counts.pending}</h2>
            <small>Awaiting administrator review</small>
          </div>

          <div className="overview-card verified-card">
            <span>Verified</span>
            <h2>{counts.verified}</h2>
            <small>Approved verification records</small>
          </div>

          <div className="overview-card expired-card">
            <span>Expired</span>
            <h2>{counts.expired}</h2>
            <small>Expired verification records</small>
          </div>
        </section>

        {/* NOTIFICATION */}

        {notice && (
          <div className="admin-notice">
            {notice}
            <button onClick={() => setNotice("")}>×</button>
          </div>
        )}

        {/* VERIFICATION QUEUE */}

        <section className="verification-section">

          <div className="verification-heading">
            <div>
              <span className="dashboard-eyebrow">
                DATABASE MANAGEMENT
              </span>
              <h2>Funding Verification Queue</h2>
              <p>
                Review programme information before approving
                it for verified recommendations.
              </p>
            </div>
          </div>

          <div className="verification-controls">
            <input
              type="search"
              placeholder="Search funding programmes..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <select
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
            >
              <option value="All">All statuses</option>
              <option value="Pending">Pending</option>
              <option value="Verified">Verified</option>
              <option value="Expired">Expired</option>
            </select>
          </div>

          {loading ? (
            <div className="dashboard-state">
              Loading funding records...
            </div>
          ) : error ? (
            <div className="dashboard-state dashboard-error">
              <p>{error}</p>
              <button onClick={fetchOpportunities}>
                Try Again
              </button>
            </div>
          ) : filtered.length === 0 ? (
            <div className="dashboard-state">
              No funding opportunities found.
            </div>
          ) : (
            <div className="verification-list">

              {filtered.map((item) => (
                <article
                  className="verification-card"
                  key={item._id}
                >
                  <div className="verification-card-header">
                    <span className="verification-type">
                      {item.type}
                    </span>

                    <span
                      className={`verification-badge ${item.verificationStatus.toLowerCase()}`}
                    >
                      {item.verificationStatus}
                    </span>
                  </div>

                  <h3>{item.name}</h3>
                  <p className="verification-provider">
                    {item.provider}
                  </p>

                  <p className="verification-description">
                    {item.description}
                  </p>

                  <div className="verification-meta">
                    <div>
                      <span>Application Status</span>
                      <strong>{item.applicationStatus}</strong>
                    </div>

                    <div>
                      <span>Last Verified</span>
                      <strong>
                        {item.lastVerifiedAt
                          ? new Date(item.lastVerifiedAt).toLocaleDateString("en-IN")
                          : "Not verified"}
                      </strong>
                    </div>
                  </div>

                  <div className="verification-actions">
                    {item.sourceUrl && (
                      <a
                        href={item.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View Official Source ↗
                      </a>
                    )}

                    <button onClick={() => openReview(item)}>
                      Review Record →
                    </button>
                  </div>
                </article>
              ))}

            </div>
          )}
        </section>

        <footer className="dashboard-footer">
          FUNDORA AI · ADMIN CONTROL CENTRE
          <span>Secure administrator workspace</span>
        </footer>
      </main>

      {/* REVIEW PANEL */}

      {selected && (
        <div
          className="review-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !saving) {
              setSelected(null);
            }
          }}
        >
          <section
            className="review-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="review-title"
          >
            <div className="review-panel-header">
              <div>
                <span className="dashboard-eyebrow">
                  ADMIN REVIEW
                </span>
                <h2 id="review-title">Review Opportunity</h2>
              </div>

              <button
                className="review-close"
                onClick={() => setSelected(null)}
                disabled={saving}
                aria-label="Close review"
              >
                ×
              </button>
            </div>

            <h3>{selected.name}</h3>
            <p className="verification-provider">
              {selected.provider}
            </p>

            <div className="review-information">
              <p><strong>Type:</strong> {selected.type}</p>
              <p><strong>Description:</strong> {selected.description}</p>
              <p>
                <strong>Funding maximum:</strong>{" "}
                {selected.fundingMax != null
                  ? `₹${selected.fundingMax.toLocaleString("en-IN")}`
                  : "Not disclosed"}
              </p>
              <p>
                <strong>Eligibility:</strong>{" "}
                {(selected.eligibilityCriteria || []).join(" · ") || "Not specified"}
              </p>
            </div>

            {selected.sourceUrl && (
              <a
                className="review-source-link"
                href={selected.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open official source ↗
              </a>
            )}

            <label>Verification Status</label>
            <select
              value={selected.verificationStatus}
              onChange={(event) =>
                setSelected({
                  ...selected,
                  verificationStatus: event.target.value
                })
              }
            >
              <option value="Pending">Pending</option>
              <option value="Verified">Verified</option>
              <option value="Expired">Expired</option>
            </select>

            <label>Application Status</label>
            <select
              value={selected.applicationStatus}
              onChange={(event) =>
                setSelected({
                  ...selected,
                  applicationStatus: event.target.value
                })
              }
            >
              <option value="Open">Open</option>
              <option value="Upcoming">Upcoming</option>
              <option value="Closed">Closed</option>
              <option value="Unknown">Unknown</option>
            </select>

            <label>Verification Notes</label>
            <textarea
              rows="5"
              placeholder="Record what you checked, the official source and any limitations..."
              value={selected.verificationNotes || ""}
              onChange={(event) =>
                setSelected({
                  ...selected,
                  verificationNotes: event.target.value
                })
              }
            />

            <p className="review-warning">
              Only mark an opportunity Verified after checking
              its official source and current programme details.
            </p>

            {/* AUDIT HISTORY */}
            <section
              className="review-audit-section"
              style={{
                marginTop: "22px",
                padding: "18px",
                border: "1px solid rgba(167, 139, 250, 0.22)",
                borderRadius: "16px",
                background: "rgba(255, 255, 255, 0.035)"
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "12px",
                  flexWrap: "wrap"
                }}
              >
                <div>
                  <span className="dashboard-eyebrow">ADMIN ACTIVITY</span>
                  <h3 style={{ margin: "6px 0 0" }}>Verification Audit History</h3>
                  <p style={{ margin: "6px 0 0", opacity: 0.72, fontSize: "13px" }}>
                    Review previous decisions, administrators and evidence notes.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={fetchAuditHistory}
                  disabled={auditLoading}
                  style={{
                    padding: "10px 14px",
                    borderRadius: "10px",
                    border: "1px solid rgba(167, 139, 250, 0.35)",
                    background: "rgba(124, 88, 230, 0.14)",
                    color: "inherit",
                    cursor: auditLoading ? "wait" : "pointer"
                  }}
                >
                  {auditLoading ? "Loading..." : showAuditHistory ? "Refresh History" : "View History"}
                </button>
              </div>

              {showAuditHistory && (
                <div style={{ marginTop: "16px" }}>
                  {auditLoading ? (
                    <p className="dashboard-state">Loading audit history...</p>
                  ) : auditError ? (
                    <div className="dashboard-state dashboard-error">
                      {auditError}
                    </div>
                  ) : auditRecords.length === 0 ? (
                    <p className="dashboard-state">
                      No audit history is available for this opportunity yet.
                    </p>
                  ) : (
                    <div style={{ display: "grid", gap: "12px" }}>
                      {auditRecords.map((audit) => (
                        <article
                          key={audit._id}
                          style={{
                            padding: "14px",
                            borderRadius: "12px",
                            border: "1px solid rgba(255, 255, 255, 0.09)",
                            background: "rgba(9, 12, 35, 0.35)"
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              gap: "10px",
                              flexWrap: "wrap"
                            }}
                          >
                            <strong>{formatAuditDate(audit.reviewedAt || audit.createdAt)}</strong>
                            <span style={{ fontSize: "12px", opacity: 0.75 }}>
                              {audit.adminEmail || "Administrator"}
                            </span>
                          </div>

                          <div style={{ marginTop: "10px", lineHeight: 1.7 }}>
                            <div>
                              <strong>Verification:</strong>{" "}
                              {audit.previousVerificationStatus || "—"}{" "}
                              <span aria-hidden="true">→</span>{" "}
                              {audit.newVerificationStatus || "—"}
                            </div>
                            <div>
                              <strong>Application:</strong>{" "}
                              {audit.previousApplicationStatus || "—"}{" "}
                              <span aria-hidden="true">→</span>{" "}
                              {audit.newApplicationStatus || "—"}
                            </div>
                          </div>

                          <p style={{ margin: "10px 0 0", whiteSpace: "pre-wrap", lineHeight: 1.6 }}>
                            {audit.verificationNotes || "No review notes recorded."}
                          </p>

                          {audit.sourceUrl && (
                            <a
                              href={audit.sourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{
                                display: "inline-block",
                                marginTop: "10px",
                                color: "#83dfff",
                                textDecoration: "none"
                              }}
                            >
                              Open recorded source ↗
                            </a>
                          )}
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </section>

            <button
              className="review-save-button"
              onClick={updateVerification}
              disabled={saving}
            >
              {saving ? "Saving..." : "Save Verification Decision"}
            </button>

          </section>
        </div>
      )}

    </div>
  );
}

export default AdminDashboard;
