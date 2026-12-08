
import { useEffect, useMemo, useState } from "react";
import { getFundingExplorer } from "./services/api";
import "./FundingExplorer.css";

function formatFunding(min, max, currency = "INR") {
  const format = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      maximumFractionDigits: 0
    }).format(amount);

  if (min == null && max == null) return "Not disclosed";
  if (min === 0 && max != null) return `Up to ${format(max)}`;
  if (min != null && max != null) {
    return `${format(min)} – ${format(max)}`;
  }
  if (max != null) return `Up to ${format(max)}`;
  return `From ${format(min)}`;
}

function StatusBadge({ children, status }) {
  return (
    <span className={`explorer-status ${status}`}>
      {children}
    </span>
  );
}

function FundingExplorer() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const fetchOpportunities = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await getFundingExplorer();

      if (!response.success) {
        throw new Error(
          response.message || "Unable to load opportunities."
        );
      }

      setData(response);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOpportunities();
  }, []);

  const opportunities = data?.opportunities || [];

  const filteredOpportunities = useMemo(() => {
    return opportunities.filter((item) => {
      const searchText = search.toLowerCase();

      const matchesSearch = [
        item.name,
        item.provider,
        item.description,
        ...(item.eligibleIndustries || [])
      ]
        .join(" ")
        .toLowerCase()
        .includes(searchText);

      const matchesType =
        typeFilter === "All" || item.type === typeFilter;

      const matchesStatus =
        statusFilter === "All" ||
        item.verificationStatus === statusFilter;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [opportunities, search, typeFilter, statusFilter]);

  if (loading) {
    return (
      <div className="explorer-page">
        <div className="explorer-message">
          <div className="funding-spinner"></div>
          <h2>Loading Funding Opportunities</h2>
          <p>Retrieving opportunities from Fundora AI...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="explorer-page">
        <div className="explorer-message">
          <h2>Unable to Load Explorer</h2>
          <p>{error}</p>
          <button onClick={fetchOpportunities}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const verificationCounts = data?.verificationCounts || {};

  return (
    <div className="explorer-page">
      <header className="explorer-header">
        <div>
          <span className="funding-eyebrow">
            FUNDORA AI INTELLIGENCE
          </span>

          <h1>Funding Explorer</h1>

          <p>
            Explore government grants, startup investments
            and funding programmes across India.
          </p>
        </div>

        <button
          className="funding-refresh"
          onClick={fetchOpportunities}
        >
          ↻ Refresh
        </button>
      </header>

      <section className="explorer-stats">
        <div className="explorer-stat">
          <span>Total Opportunities</span>
          <h2>{data?.totalOpportunities ?? 0}</h2>
        </div>

        <div className="explorer-stat">
          <span>Verified</span>
          <h2>{verificationCounts.verified ?? 0}</h2>
        </div>

        <div className="explorer-stat">
          <span>Pending</span>
          <h2>{verificationCounts.pending ?? 0}</h2>
        </div>

        <div className="explorer-stat">
          <span>Expired</span>
          <h2>{verificationCounts.expired ?? 0}</h2>
        </div>
      </section>

      <section className="explorer-controls">
        <input
          type="search"
          placeholder="Search schemes, providers or industries..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          value={typeFilter}
          onChange={(event) => setTypeFilter(event.target.value)}
        >
          <option value="All">All funding types</option>
          <option value="Government">Government</option>
          <option value="Private">Private</option>
        </select>

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All verification statuses</option>
          <option value="Verified">Verified</option>
          <option value="Pending">Pending</option>
          <option value="Expired">Expired</option>
        </select>
      </section>

      <div className="explorer-results-heading">
        <h2>Available Opportunities</h2>
        <span>
          {filteredOpportunities.length} results
        </span>
      </div>

      {filteredOpportunities.length === 0 ? (
        <div className="explorer-empty">
          <h3>No opportunities found</h3>
          <p>
            Try changing your search or filter settings.
          </p>
        </div>
      ) : (
        <section className="explorer-grid">
          {filteredOpportunities.map((item) => (
            <article
              className="explorer-card"
              key={item._id}
            >
              <div className="explorer-card-top">
                <span className="funding-type">
                  {item.type}
                </span>

                <StatusBadge
                  status={item.verificationStatus.toLowerCase()}
                >
                  {item.verificationStatus}
                </StatusBadge>
              </div>

              <h3>{item.name}</h3>

              <p className="explorer-provider">
                {item.provider}
              </p>

              <p className="explorer-description">
                {item.description}
              </p>

              <div className="explorer-funding">
                <span>Funding support</span>
                <strong>
                  {formatFunding(
                    item.fundingMin,
                    item.fundingMax,
                    item.currency
                  )}
                </strong>
              </div>

              <div className="explorer-detail">
                <span>Application status</span>
                <strong>{item.applicationStatus || "Unknown"}</strong>
              </div>

              <div className="explorer-tags">
                {(item.eligibleStages || []).map((stage) => (
                  <span key={stage}>{stage}</span>
                ))}
              </div>

              <details className="explorer-details">
                <summary>View eligibility and documents</summary>

                <div>
                  <h4>Eligible industries</h4>
                  <p>
                    {item.eligibleIndustries?.length
                      ? item.eligibleIndustries.join(", ")
                      : "Not specified"}
                  </p>

                  <h4>Eligible locations</h4>
                  <p>
                    {item.eligibleLocations?.length
                      ? item.eligibleLocations.join(", ")
                      : "Not specified"}
                  </p>

                  <h4>Eligibility criteria</h4>
                  <ul>
                    {(item.eligibilityCriteria || []).map(
                      (criterion, index) => (
                        <li key={index}>{criterion}</li>
                      )
                    )}
                  </ul>

                  <h4>Required documents</h4>
                  <ul>
                    {(item.requiredDocuments || []).map(
                      (document, index) => (
                        <li key={index}>{document}</li>
                      )
                    )}
                  </ul>

                  <h4>Verification notes</h4>
                  <p>
                    {item.verificationNotes ||
                      "No additional verification notes."}
                  </p>

                  <h4>Last verified</h4>
                  <p>
                    {item.lastVerifiedAt
                      ? new Date(item.lastVerifiedAt).toLocaleDateString("en-IN")
                      : "Not yet verified"}
                  </p>
                </div>
              </details>

              <div className="explorer-links">
                {item.applicationUrl && (
                  <a
                    href={item.applicationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Programme Page ↗
                  </a>
                )}

                {item.sourceUrl && (
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Source ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </section>
      )}

      <p className="explorer-disclaimer">
        Funding information is subject to official programme
        guidelines and verification. A listed opportunity is
        not a guarantee of eligibility or funding approval.
      </p>
    </div>
  );
}

export default FundingExplorer;
