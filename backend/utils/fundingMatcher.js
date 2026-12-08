
function normalize(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[_-]/g, " ")
    .replace(/\s+/g, " ");
}

// Standardise common industry names
function normalizeIndustry(value) {
  const industry = normalize(value);

  const aliases = {
    ai: "artificial intelligence",
    "machine learning": "artificial intelligence",
    ml: "artificial intelligence",
    biotech: "biotechnology",
    "health tech": "healthcare",
    medtech: "medical devices",
    fintech: "financial technology",
    agritech: "agriculture"
  };

  return aliases[industry] || industry;
}

// Standardise startup stages
function normalizeStage(value) {
  const stage = normalize(value);

  const aliases = {
    idea: "idea stage",
    ideation: "idea stage",
    prototype: "prototype",
    prototyping: "prototype",
    mvp: "mvp",
    "minimum viable product": "mvp",
    "early stage": "early stage",
    "growth": "growth stage",
    "growth stage": "growth stage"
  };

  return aliases[stage] || stage;
}

function calculateFundingMatch(profile, opportunity) {
  const weights = {
    industry: 30,
    stage: 25,
    funding: 25,
    location: 10,
    other: 10
  };

  const checks = [];

  let earned = 0;
  let knownWeight = 0;

  const totalWeight = Object.values(weights).reduce(
    (sum, weight) => sum + weight,
    0
  );

  function evaluate(field, weight, result, reason) {
    if (result !== "unknown") {
      knownWeight += weight;
    }

    if (result === "match") {
      earned += weight;
    }

    checks.push({
      field,
      weight,
      result,
      reason
    });
  }

  // 1. Industry matching
  const industry = normalizeIndustry(profile.industry);

  const industries = (opportunity.eligibleIndustries || [])
    .map(normalizeIndustry);

  if (!industry || industries.length === 0) {
    evaluate(
      "Industry",
      weights.industry,
      "unknown",
      "Industry eligibility requires confirmation."
    );
  } else if (
    industries.includes("all") ||
    industries.includes("any") ||
    industries.includes(industry)
  ) {
    evaluate(
      "Industry",
      weights.industry,
      "match",
      "Startup industry matches the listed eligible industries."
    );
  } else {
    evaluate(
      "Industry",
      weights.industry,
      "no_match",
      "Startup industry is not listed among eligible industries."
    );
  }

  // 2. Startup stage matching
  const stage = normalizeStage(profile.stage);

  const stages = (opportunity.eligibleStages || [])
    .map(normalizeStage);

  if (!stage || stages.length === 0) {
    evaluate(
      "Stage",
      weights.stage,
      "unknown",
      "Startup stage eligibility requires confirmation."
    );
  } else if (
    stages.includes("all") ||
    stages.includes("any") ||
    stages.includes(stage)
  ) {
    evaluate(
      "Stage",
      weights.stage,
      "match",
      "Startup stage matches the listed eligible stages."
    );
  } else {
    evaluate(
      "Stage",
      weights.stage,
      "no_match",
      "Startup stage is not listed among eligible stages."
    );
  }

  // 3. Funding amount matching
  const fundingMap = {
    "below ₹5 lakhs": [0, 500000],
    "₹5 lakhs – ₹10 lakhs": [500000, 1000000],
    "₹10 lakhs – ₹25 lakhs": [1000000, 2500000],
    "₹25 lakhs – ₹50 lakhs": [2500000, 5000000],
    "₹50 lakhs – ₹1 crore": [5000000, 10000000],
    "above ₹1 crore": [10000000, Infinity]
  };

  const fundingKey = normalize(profile.fundingAmount);
  const requestedRange = fundingMap[fundingKey];

  if (
    !requestedRange ||
    opportunity.fundingMin == null ||
    opportunity.fundingMax == null
  ) {
    evaluate(
      "Funding amount",
      weights.funding,
      "unknown",
      "Funding range compatibility needs confirmation."
    );
  } else {
    const overlaps =
      requestedRange[0] <= opportunity.fundingMax &&
      requestedRange[1] >= opportunity.fundingMin;

    evaluate(
      "Funding amount",
      weights.funding,
      overlaps ? "match" : "no_match",
      overlaps
        ? "Requested funding range overlaps the listed funding range."
        : "Requested funding range does not overlap the listed funding range."
    );
  }

  // 4. Location matching
  const country = normalize(profile.country);

  const locations = (opportunity.eligibleLocations || [])
    .map(normalize);

  if (!country || locations.length === 0) {
    evaluate(
      "Location",
      weights.location,
      "unknown",
      "Geographic eligibility needs confirmation."
    );
  } else if (
    locations.includes("all") ||
    locations.includes("any") ||
    locations.includes(country)
  ) {
    evaluate(
      "Location",
      weights.location,
      "match",
      "The startup country matches the listed eligible locations."
    );
  } else {
    evaluate(
      "Location",
      weights.location,
      "no_match",
      "The startup country is not listed among eligible locations."
    );
  }

  // 5. Additional eligibility
  const criteria = opportunity.eligibilityCriteria || [];

  evaluate(
    "Additional eligibility",
    weights.other,
    "unknown",
    criteria.length > 0
      ? "Additional eligibility conditions require manual verification."
      : "No additional eligibility information is available."
  );

  // Score is calculated against the full 100 points.
  // Unknown criteria do not receive points.
  const score = Math.round(
    (earned / totalWeight) * 100
  );

  // Coverage indicates how much information was assessed.
  const coverage = Math.round(
    (knownWeight / totalWeight) * 100
  );

  const hasMismatch = checks.some(
    (check) => check.result === "no_match"
  );

  const hasUnknown = checks.some(
    (check) => check.result === "unknown"
  );

  // 6. Eligibility assessment
  let eligibility;

  if (hasMismatch) {
    eligibility = "Potentially Not Eligible";
  } else if (hasUnknown) {
    eligibility = "Needs Verification";
  } else {
    eligibility = "Potentially Eligible";
  }

  // 7. Programme verification and availability
  const verificationStatus =
    opportunity.verificationStatus || "Pending";

  const applicationStatus =
    opportunity.applicationStatus || "Unknown";

  const isVerified = verificationStatus === "Verified";

  const isActive = opportunity.isActive !== false;

  const deadlinePassed =
    opportunity.deadline &&
    new Date(opportunity.deadline).getTime() < Date.now();

  const isExpired =
    verificationStatus === "Expired" ||
    applicationStatus === "Closed" ||
    Boolean(deadlinePassed);

  // Only verified, active, non-expired opportunities
  // can appear as verified recommendations.
  const isRecommended =
    isVerified &&
    isActive &&
    !isExpired &&
    !hasMismatch;

  // Applying requires a verified and open opportunity.
  const canApply =
    isRecommended &&
    applicationStatus === "Open";

  let recommendationStatus;

  if (!isActive || isExpired) {
    recommendationStatus = "Unavailable";
  } else if (hasMismatch) {
    recommendationStatus = "Not Eligible";
  } else if (!isVerified) {
    recommendationStatus = "Needs Verification";
  } else if (applicationStatus === "Closed") {
    recommendationStatus = "Closed";
  } else if (applicationStatus === "Upcoming") {
    recommendationStatus = "Upcoming";
  } else if (applicationStatus === "Unknown") {
    recommendationStatus = "Availability Unconfirmed";
  } else {
    recommendationStatus = "Recommended";
  }

  return {
    opportunityId: opportunity._id,
    name: opportunity.name,
    type: opportunity.type,
    provider: opportunity.provider,

    score,
    coverage,
    eligibility,
    checks,

    verificationStatus,
    applicationStatus,

    recommendationStatus,
    isRecommended,
    canApply,

    applicationUrl: opportunity.applicationUrl,
    sourceUrl: opportunity.sourceUrl,

    verificationNotes: opportunity.verificationNotes || "",
    lastVerifiedAt: opportunity.lastVerifiedAt || null,
    lastReviewedAt: opportunity.lastReviewedAt || null
  };
}

module.exports = {
  calculateFundingMatch
};
