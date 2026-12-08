
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const axios = require("axios");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const FundingOpportunity = require("./models/FundingOpportunity");
const VerificationAudit = require("./models/VerificationAudit");
const { calculateFundingMatch } = require("./utils/fundingMatcher");

const app = express();

app.use(cors());
app.use(express.json({ limit: "1mb" }));

// ==========================================
// 1. MONGODB ATLAS CONNECTION
// ==========================================

async function connectDatabase() {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is missing.");
    }

    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 10000
    });

    console.log("MongoDB Atlas connected successfully!");

  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    throw error;
  }
}

// ==========================================
// 2. HOME ROUTE
// ==========================================

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Fundora AI Backend is running!"
  });
});

// ==========================================
// 3. HEALTH CHECK
// ==========================================

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    status: "OK",
    project: "Fundora AI",
    service: "IBM Granite",
    database:
      mongoose.connection.readyState === 1
        ? "Connected"
        : "Disconnected"
  });
});

// ==========================================
// 4. GET VERIFIED FUNDING OPPORTUNITIES
// ==========================================

app.get("/api/funding", async (req, res) => {
  try {
    const opportunities = await FundingOpportunity.find({
      verificationStatus: "Verified",
      isActive: true
    }).sort({ lastVerifiedAt: -1 });

    res.json({
      success: true,
      count: opportunities.length,
      opportunities
    });

  } catch (error) {
    console.error("Funding retrieval error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve funding opportunities."
    });
  }
});

// ==========================================
// 5. FUNDING OPPORTUNITIES EXPLORER API
// ==========================================

app.get("/api/funding/explorer", async (req, res) => {
  try {
    const opportunities = await FundingOpportunity.find({
      isActive: true
    })
      .select(
  "name type provider description fundingMin fundingMax currency eligibleStages eligibleIndustries eligibleLocations eligibilityCriteria requiredDocuments deadline applicationUrl sourceUrl verificationStatus applicationStatus sourceType verificationNotes lastVerifiedAt lastReviewedAt"
)
      .sort({ createdAt: -1 })
      .lean();

    const verificationCounts = {
      pending: opportunities.filter(
        (item) => item.verificationStatus === "Pending"
      ).length,

      verified: opportunities.filter(
        (item) => item.verificationStatus === "Verified"
      ).length,

      expired: opportunities.filter(
        (item) => item.verificationStatus === "Expired"
      ).length
    };

    const applicationStatusCounts = {
      open: opportunities.filter(
        (item) => item.applicationStatus === "Open"
      ).length,

      upcoming: opportunities.filter(
        (item) => item.applicationStatus === "Upcoming"
      ).length,

      closed: opportunities.filter(
        (item) => item.applicationStatus === "Closed"
      ).length,

      unknown: opportunities.filter(
        (item) => item.applicationStatus === "Unknown"
      ).length
    };

    res.json({
      success: true,
      totalOpportunities: opportunities.length,
      verificationCounts,
      applicationStatusCounts,
      opportunities,
      message: "Funding opportunities retrieved successfully."
    });

  } catch (error) {
    console.error("Funding explorer error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve funding explorer data."
    });
  }
});

// ==========================================
// 6. ADMIN AUTHENTICATION MIDDLEWARE
// ==========================================

function verifyAdmin(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Admin authentication required."
      });
    }

    const token = authHeader.split(" ")[1];

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        success: false,
        message: "JWT authentication is not configured."
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    if (
      decoded.role !== "admin" ||
      decoded.email !== process.env.ADMIN_EMAIL
    ) {
      return res.status(403).json({
        success: false,
        message: "Administrator access denied."
      });
    }

    req.admin = decoded;

    next();

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired admin session."
    });
  }
}

// ==========================================
// 7. ADMIN LOGIN API
// ==========================================

app.post("/api/admin/login", async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required."
      });
    }

    const requiredVariables = [
      "ADMIN_EMAIL",
      "ADMIN_PASSWORD_HASH",
      "JWT_SECRET"
    ];

    const missing = requiredVariables.filter(
      (variable) => !process.env[variable]
    );

    if (missing.length > 0) {
      return res.status(500).json({
        success: false,
        message: "Admin authentication is not configured."
      });
    }

    const emailMatches =
      email.trim().toLowerCase() ===
      process.env.ADMIN_EMAIL.trim().toLowerCase();

    const passwordMatches = await bcrypt.compare(
      password,
      process.env.ADMIN_PASSWORD_HASH
    );

    if (!emailMatches || !passwordMatches) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password."
      });
    }

    const token = jwt.sign(
      {
        role: "admin",
        email: process.env.ADMIN_EMAIL
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "2h"
      }
    );

    res.json({
      success: true,
      message: "Admin login successful.",
      token,
      admin: {
        email: process.env.ADMIN_EMAIL,
        role: "admin"
      }
    });

  } catch (error) {
    console.error("Admin login error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to process admin login."
    });
  }
});

// ==========================================
// 8. ADMIN SESSION CHECK
// ==========================================

app.get(
  "/api/admin/me",
  verifyAdmin,
  (req, res) => {
    res.json({
      success: true,
      admin: {
        email: req.admin.email,
        role: req.admin.role
      }
    });
  }
);

// ==========================================
// 9. ADMIN - GET FUNDING RECORDS FOR REVIEW
// ==========================================

app.get(
  "/api/admin/funding",
  verifyAdmin,
  async (req, res) => {
    try {
      const opportunities = await FundingOpportunity.find({
        isActive: true
      }).sort({ createdAt: -1 });

      res.json({
        success: true,
        count: opportunities.length,
        opportunities
      });

    } catch (error) {
      console.error("Admin funding retrieval error:", error.message);

      res.status(500).json({
        success: false,
        message: "Unable to retrieve funding records."
      });
    }
  }
);


// ==========================================
// ADMIN - GET FUNDING VERIFICATION AUDIT HISTORY
// ==========================================

app.get(
  "/api/admin/funding/:id/audit",
  verifyAdmin,
  async (req, res) => {
    try {
      const { id } = req.params;

      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid funding opportunity ID."
        });
      }

      const opportunity = await FundingOpportunity.findOne({
        _id: id,
        isActive: true
      }).select("_id name");

      if (!opportunity) {
        return res.status(404).json({
          success: false,
          message: "Active funding opportunity not found."
        });
      }

      const audits = await VerificationAudit.find({
        opportunityId: opportunity._id
      })
        .sort({ reviewedAt: -1, createdAt: -1 })
        .limit(100)
        .lean();

      return res.json({
        success: true,
        opportunity: {
          id: opportunity._id,
          name: opportunity.name
        },
        count: audits.length,
        audits
      });

    } catch (error) {
      console.error(
        "Admin audit history retrieval error:",
        error.message
      );

      return res.status(500).json({
        success: false,
        message: "Unable to retrieve verification audit history."
      });
    }
  }
);



// ==========================================
// 10. ADMIN - UPDATE FUNDING VERIFICATION
// WITH VERIFICATION AUDIT HISTORY
// ==========================================

app.patch(
  "/api/admin/funding/:id/verification",
  verifyAdmin,
  async (req, res) => {
    try {
      const {
        verificationStatus,
        applicationStatus,
        verificationNotes
      } = req.body || {};

      const allowedVerificationStatuses = [
        "Pending",
        "Verified",
        "Expired"
      ];

      const allowedApplicationStatuses = [
        "Open",
        "Upcoming",
        "Closed",
        "Unknown"
      ];

      if (
        !allowedVerificationStatuses.includes(verificationStatus)
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid verification status."
        });
      }

      if (
        !allowedApplicationStatuses.includes(applicationStatus)
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid application status."
        });
      }

      if (
        typeof verificationNotes !== "string" ||
        !verificationNotes.trim()
      ) {
        return res.status(400).json({
          success: false,
          message: "Verification notes are required."
        });
      }

      // Find the active funding opportunity
      const opportunity = await FundingOpportunity.findById(
        req.params.id
      );

      if (!opportunity || !opportunity.isActive) {
        return res.status(404).json({
          success: false,
          message: "Active funding opportunity not found."
        });
      }

      // Capture previous values before updating
      const previousVerificationStatus =
        opportunity.verificationStatus;

      const previousApplicationStatus =
        opportunity.applicationStatus;

      // The authentication middleware must attach
      // the decoded administrator details to req.admin.
      const adminEmail = req.admin?.email;

      if (!adminEmail) {
        return res.status(401).json({
          success: false,
          message: "Administrator identity could not be verified."
        });
      }

      const reviewTime = new Date();

      // Update the funding opportunity
      opportunity.verificationStatus = verificationStatus;
      opportunity.applicationStatus = applicationStatus;

      opportunity.verificationNotes =
        verificationNotes.trim().slice(0, 2000);

      opportunity.lastReviewedAt = reviewTime;

      // Only record a successful verification timestamp
      // when the opportunity is marked Verified.
      if (verificationStatus === "Verified") {
        opportunity.lastVerifiedAt = reviewTime;
      }

      await opportunity.save();

      // Create a separate audit history record
      const audit = await VerificationAudit.create({
        opportunityId: opportunity._id,
        opportunityName: opportunity.name,

        adminEmail,

        previousVerificationStatus,
        newVerificationStatus: verificationStatus,

        previousApplicationStatus,
        newApplicationStatus: applicationStatus,

        verificationNotes: opportunity.verificationNotes,

        sourceUrl: opportunity.sourceUrl,

        reviewedAt: reviewTime
      });

      console.log(
        `Admin audit created for: ${opportunity.name}`
      );

      return res.json({
        success: true,
        message: "Funding record and audit history updated successfully.",
        opportunity,
        audit
      });

    } catch (error) {
      console.error(
        "Admin verification error:",
        error.message
      );

      return res.status(500).json({
        success: false,
        message: "Unable to update funding verification."
      });
    }
  }
);

// 11. FUNDING MATCHING API
// ==========================================



app.post("/api/funding/matches", async (req, res) => {
  try {
    const { profile } = req.body || {};

    if (
      !profile ||
      typeof profile !== "object" ||
      Array.isArray(profile)
    ) {
      return res.status(400).json({
        success: false,
        message: "A valid startup profile is required."
      });
    }

    const opportunities = await FundingOpportunity.find({
      isActive: true
    });

    const results = opportunities.map((opportunity) =>
      calculateFundingMatch(profile, opportunity)
    );

    // Sort by profile compatibility score
    const sortByScore = (a, b) => b.score - a.score;

    // Verified recommendations
    const verifiedMatches = results
      .filter((item) => item.isRecommended)
      .sort(sortByScore);

    // Pending verification
    const pendingMatches = results
  .filter(
    (item) => item.verificationStatus === "Pending"
  )
  .sort(sortByScore);

    // Verified but not currently available
    const upcomingMatches = results
      .filter(
        (item) =>
          item.recommendationStatus === "Upcoming" ||
          item.recommendationStatus === "Availability Unconfirmed"
      )
      .sort(sortByScore);

    // Opportunities with eligibility mismatches
    const notEligibleMatches = results
      .filter(
        (item) =>
          item.recommendationStatus === "Not Eligible"
      )
      .sort(sortByScore);

    // Expired, inactive or closed opportunities
    const expiredMatches = results.filter(
      (item) =>
        item.recommendationStatus === "Unavailable" ||
        item.recommendationStatus === "Closed"
    );

    // Application status statistics
    const applicationStatusCounts = {
      open: results.filter(
        (item) => item.applicationStatus === "Open"
      ).length,

      upcoming: results.filter(
        (item) => item.applicationStatus === "Upcoming"
      ).length,

      closed: results.filter(
        (item) => item.applicationStatus === "Closed"
      ).length,

      unknown: results.filter(
        (item) => item.applicationStatus === "Unknown"
      ).length
    };

    return res.json({
      success: true,

      totalEvaluated: results.length,

      verifiedCount: verifiedMatches.length,
      verifiedMatches,

      pendingCount: pendingMatches.length,
      pendingMatches,

      upcomingCount: upcomingMatches.length,
      upcomingMatches,

      notEligibleCount: notEligibleMatches.length,
      notEligibleMatches,

      expiredCount: expiredMatches.length,
      expiredMatches,

      applicationStatusCounts,

      message:
        "Funding opportunities evaluated successfully. Only verified, eligible opportunities are included in recommendations."
    });

  } catch (error) {
    console.error("Funding matching error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to calculate funding matches."
    });
  }
});


// ==========================================
// 12. IBM CLOUD IAM AUTHENTICATION
// ==========================================

async function getIamToken() {
  const response = await axios.post(
    "https://iam.cloud.ibm.com/identity/token",
    new URLSearchParams({
      grant_type:
        "urn:ibm:params:oauth:grant-type:apikey",
      apikey: process.env.IBM_CLOUD_API_KEY
    }),
    {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      }
    }
  );

  return response.data.access_token;
}

// ==========================================
// 13. STARTUP PROFILE FORMATTER
// ==========================================

function formatStartupProfile(profile) {
  if (
    !profile ||
    typeof profile !== "object" ||
    Array.isArray(profile)
  ) {
    return "No startup profile has been provided.";
  }

  const allowedFields = [
    ["Startup Name", "startupName"],
    ["Description", "description"],
    ["Industry", "industry"],
    ["Startup Stage", "stage"],
    ["Country", "country"],
    ["State / Region", "state"],
    ["Funding Requirement", "fundingAmount"],
    ["Business Model", "businessModel"],
    ["Team Size", "teamSize"]
  ];

  const details = allowedFields
    .map(([label, key]) => {
      const value = profile[key];

      if (
        typeof value !== "string" ||
        !value.trim()
      ) {
        return null;
      }

      return `${label}: ${value.trim().slice(0, 500)}`;
    })
    .filter(Boolean);

  return details.length
    ? details.join("\n")
    : "The startup profile is empty.";
}

// ==========================================
// 14. FUNDORA AI - IBM GRANITE CHAT API
// ==========================================


app.post("/api/chat", async (req, res) => {
  try {
    const { message, profile } = req.body || {};

    if (
      !message ||
      typeof message !== "string" ||
      !message.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter a message."
      });
    }

    const requiredVariables = [
      "IBM_CLOUD_API_KEY",
      "WATSONX_PROJECT_ID",
      "WATSONX_URL",
      "WATSONX_MODEL_ID",
      "WATSONX_API_VERSION"
    ];

    const missing = requiredVariables.filter(
      (variable) => !process.env[variable]
    );

    if (missing.length > 0) {
      return res.status(500).json({
        success: false,
        message: "Missing backend environment configuration."
      });
    }

    // 1. Startup profile context
    const startupContext = formatStartupProfile(profile);

    // 2. Retrieve active funding records from MongoDB
    const opportunities = await FundingOpportunity.find({
      isActive: true
    })
      .select(
        "name type provider description fundingMin fundingMax currency eligibleStages eligibleIndustries eligibleLocations eligibilityCriteria applicationStatus verificationStatus verificationNotes deadline applicationUrl sourceUrl sourceType"
      )
      .lean();

    // 3. Convert database records into AI-readable context
    const fundingContext = opportunities.length
      ? opportunities.map((item, index) => `
OPPORTUNITY ${index + 1}
Name: ${item.name}
Type: ${item.type}
Provider: ${item.provider}
Description: ${item.description || "Not provided"}
Funding Minimum: ${item.fundingMin ?? "Not specified"}
Funding Maximum: ${item.fundingMax ?? "Not specified"}
Currency: ${item.currency || "INR"}
Eligible Stages: ${(item.eligibleStages || []).join(", ") || "Not specified"}
Eligible Industries: ${(item.eligibleIndustries || []).join(", ") || "Not specified"}
Eligible Locations: ${(item.eligibleLocations || []).join(", ") || "Not specified"}
Eligibility Criteria: ${(item.eligibilityCriteria || []).join("; ") || "Not specified"}
Verification Status: ${item.verificationStatus}
Application Status: ${item.applicationStatus}
Verification Notes: ${item.verificationNotes || "No verification notes"}
Deadline: ${item.deadline || "Not specified"}
Source Type: ${item.sourceType || "Not specified"}
Application URL: ${item.applicationUrl || "Not provided"}
Official Source URL: ${item.sourceUrl || "Not provided"}
      `).join("\n")
      : "No active funding opportunities are currently available in the database.";

    // 4. Obtain IBM IAM access token
    const token = await getIamToken();

    // 5. Send profile and database context to IBM Granite
    const graniteResponse = await axios.post(
      `${process.env.WATSONX_URL}/ml/v1/text/chat?version=${process.env.WATSONX_API_VERSION}`,
      {
        model_id: process.env.WATSONX_MODEL_ID,
        project_id: process.env.WATSONX_PROJECT_ID,

        messages: [
          {
            role: "system",

            content: `You are Fundora AI, an intelligent startup funding discovery assistant for India.

YOUR ROLE:
Help startup founders understand funding opportunities, eligibility requirements, documents, and application procedures.

STARTUP PROFILE:
${startupContext}

FUNDING DATABASE:
The following records have been retrieved directly from the Fundora AI MongoDB database.

${fundingContext}

DATABASE RULES:
1. Use the supplied database records when answering questions about specific Fundora AI opportunities.
2. Never invent database records or claim that a record exists if it is not listed above.
3. Treat verificationStatus "Pending" as unverified.
4. Treat verificationStatus "Expired" as expired.
5. Only treat verificationStatus "Verified" as administrator-approved.
6. Never describe a Pending or Expired record as a verified recommendation.
7. Clearly communicate both verificationStatus and applicationStatus.
8. Application status "Open" does not mean administrator verification is complete.
9. Do not claim that an opportunity is currently accepting applications merely because its applicationStatus is "Open". Explain its recorded status and verification limitations.
10. Use verificationNotes and official source URLs when explaining uncertainty.
11. If a database field is missing, say "Not specified in the database."
12. Do not confuse database records with general funding suggestions.

PERSONALIZATION:
1. Use the supplied startup profile.
2. Consider industry, stage, location, team size, business model, and funding requirement.
3. Explain relevant eligibility requirements without guaranteeing eligibility.
4. Do not repeatedly ask for information already present in the profile.

FUNDING CLASSIFICATION:
1. Grants are generally non-repayable and non-dilutive, subject to scheme conditions.
2. Equity funding involves exchanging company ownership for investment.
3. Loans require repayment, usually with interest.
4. Convertible instruments may convert into equity.
5. Accelerators and incubators may provide mentorship, infrastructure, or funding, with terms varying by programme.
6. Fund of Funds for Startups is not a direct grant to startups. It operates through eligible investment funds (AIFs).

ACCURACY:
1. Never invent schemes, funding amounts, deadlines, eligibility requirements, documents, or application links.
2. Do not present the Startup India Seed Fund Scheme as currently open. Its startup application deadline was 31 May 2026. Mention it as a past scheme unless a new official call is confirmed.
3. Prefer official government and institutional sources.
4. Clearly distinguish confirmed database information from general information.
5. If information is uncertain, state "Requires official verification."
6. Never guarantee funding approval.

COMMUNICATION:
Use simple, professional language.
Give structured, practical answers.
Explain unfamiliar funding terminology.
Use tables when comparing funding types.
Prioritize accuracy over long lists of suggestions.`

          },

          {
            role: "user",
            content: message.trim().slice(0, 4000)
          }
        ],

        max_tokens: 900,
        temperature: 0.3
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          Accept: "application/json"
        },

        timeout: 60000
      }
    );

    // 6. Extract Granite response
    const answer =
      graniteResponse.data.choices?.[0]?.message?.content;

    if (!answer) {
      console.error(
        "Unexpected Granite response:",
        graniteResponse.data
      );

      return res.status(502).json({
        success: false,
        message: "Granite returned an unexpected response."
      });
    }

    return res.json({
      success: true,
      reply: answer
    });

  } catch (error) {
    console.error(
      "Fundora AI error:",
      error.response?.data || error.message
    );

    return res.status(error.response?.status || 500).json({
      success: false,
      message:
        "Unable to get a response from IBM Granite. Please check the backend configuration and try again."
    });
  }
});

// ==========================================
// 15. START SERVER
// ==========================================

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await connectDatabase();

    app.listen(PORT, () => {
      console.log(
        `Fundora AI server running at http://localhost:${PORT}`
      );
    });

  } catch (error) {
    console.error(
      "Fundora AI could not start:",
      error.message
    );

    process.exit(1);
  }
}

startServer();
