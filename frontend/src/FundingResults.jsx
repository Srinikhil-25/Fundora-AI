
import { useEffect, useState } from "react";
import { getFundingMatches } from "./services/api";
import "./FundingResults.css";

function FundingCard({ item, pending = false }) {
  return (
    <div className="funding-card" key={item.opportunityId}>
      <div className="funding-card-top">
        <span className="funding-type">{item.type}</span>

        <span className="funding-score">
          {item.score}% Match
        </span>
      </div>

      <h3>{item.name}</h3>

      <p className="funding-provider">
        Provided by {item.provider}
      </p>

     <div className="funding-eligibility">
  <strong>
    {item.verificationStatus === "Verified"
      ? "✓ Admin Verified"
      : item.verificationStatus === "Expired"
      ? "Expired"
      : "Pending Verification"}
  </strong>

  <p>
    Eligibility: {item.eligibility || "Not assessed"}
  </p>
</div>

      {pending && (
        <div className="pending-notice">
          <strong>Pending Verification</strong>
          <p>
            This opportunity has not yet been approved for
            verified recommendations. Check the official
            source before making an application decision.
          </p>
        </div>
      )}

      <div className="funding-match-details">
        <p>
          <strong>Match coverage:</strong>{" "}
          {item.coverage ?? 0}%
        </p>

        <p>
          <strong>Verification:</strong>{" "}
          {item.verificationStatus || "Pending"}
        </p>

        <p>
          <strong>Application status:</strong>{" "}
          {item.applicationStatus || "Unknown"}
        </p>

        {item.lastVerifiedAt && (
          <p>
            <strong>Last verified:</strong>{" "}
            {new Date(item.lastVerifiedAt).toLocaleDateString("en-IN")}
          </p>
        )}
      </div>

      <div className="funding-card-links">
        {item.canApply && item.applicationUrl && (
          <a
            href={item.applicationUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Apply Now ↗
          </a>
        )}

        {!item.canApply && item.applicationUrl && (
          <a
            href={item.applicationUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            View Programme Details ↗
          </a>
        )}

        {item.sourceUrl && (
          <a
            href={item.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Official Source ↗
          </a>
        )}
      </div>
    </div>
  );
}

function FundingResults() {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchMatches = async () => {
    setLoading(true);
    setError("");

    try {
      const savedProfile = localStorage.getItem(
        "fundoraStartupProfile"
      );

      if (!savedProfile) {
        throw new Error(
          "Please complete your startup profile first."
        );
      }

      const profile = JSON.parse(savedProfile);
      const data = await getFundingMatches(profile);

      if (!data || !data.success) {
        throw new Error(
          data?.message || "Unable to calculate funding matches."
        );
      }

      setResults(data);
    } catch (err) {
      setError(
        err.message || "Something went wrong while loading results."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMatches();
  }, []);

  if (loading) {
    return (
      <div className="funding-page">
        <div className="funding-loading">
          <div className="funding-spinner"></div>
          <h2>Finding Funding Opportunities</h2>
          <p>Analyzing your startup profile...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="funding-page">
        <div className="funding-empty">
          <h2>Unable to Load Funding Results</h2>
          <p>{error}</p>
          <button onClick={fetchMatches}>Try Again</button>
        </div>
      </div>
    );
  }

  const matches = results?.verifiedMatches || [];
  const pendingMatches = results?.pendingMatches || [];

  const pendingCount = results?.pendingCount ?? pendingMatches.length;
  const expiredCount = results?.expiredCount ?? 0;
  const totalEvaluated = results?.totalEvaluated ?? 0;

  return (
    <div className="funding-page">
      <div className="funding-header">
        <div>
          <span className="funding-eyebrow">
            FUNDORA AI INTELLIGENCE
          </span>

          <h1>Your Funding Opportunities</h1>

          <p>
            Discover funding opportunities evaluated against
            your startup profile.
          </p>
        </div>

        <button
          className="funding-refresh"
          onClick={fetchMatches}
        >
          ↻ Refresh Results
        </button>
      </div>

      <div className="funding-stats">
        <div className="funding-stat-card">
          <span>Opportunities Evaluated</span>
          <h2>{totalEvaluated}</h2>
        </div>

        <div className="funding-stat-card">
          <span>Verified Matches</span>
          <h2>{matches.length}</h2>
        </div>

        <div className="funding-stat-card">
          <span>Pending Verification</span>
          <h2>{pendingCount}</h2>
        </div>
      </div>

      {/* VERIFIED OPPORTUNITIES */}
      <div className="funding-results-section">
        <h2>Recommended Opportunities</h2>

        {matches.length > 0 ? (
          <div className="funding-grid">
            {matches.map((item, index) => (
              <FundingCard
                key={item.opportunityId || index}
                item={item}
              />
            ))}
          </div>
        ) : (
          <div className="funding-empty">
            <div className="funding-empty-icon">✦</div>
            <h3>No Verified Matches Yet</h3>
            <p>
              No opportunities are currently approved for
              verified recommendations. Check the potential
              opportunities below.
            </p>
          </div>
        )}
      </div>

      {/* PENDING OPPORTUNITIES */}
      <div className="funding-results-section">
        <h2>Potential Opportunities</h2>

        <p>
          These opportunities may match your startup profile,
          but their information is awaiting verification.
        </p>

        {pendingMatches.length > 0 ? (
          <div className="funding-grid">
            {pendingMatches.map((item, index) => (
              <FundingCard
                key={item.opportunityId || index}
                item={item}
                pending
              />
            ))}
          </div>
        ) : (
          <div className="funding-empty">
            <h3>No Pending Opportunities</h3>
            <p>
              There are no pending opportunities to display.
            </p>
          </div>
        )}
      </div>

      {expiredCount > 0 && (
        <p>
          {expiredCount} opportunities have expired verification
          status and are excluded from recommendations.
        </p>
      )}

      <p className="funding-disclaimer">
        Eligibility scores are indicative and do not guarantee
        funding approval. Always review official scheme guidelines
        before applying.
      </p>
    </div>
  );
}

export default FundingResults;
