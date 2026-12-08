
require("dotenv").config();

const mongoose = require("mongoose");
const FundingOpportunity = require("../models/FundingOpportunity");

const fundingRecords = [
  // 1. BIRAC BIOTECHNOLOGY IGNITION GRANT
  {
    name: "Biotechnology Ignition Grant (BIG)",
    type: "Government",
    provider: "BIRAC - Department of Biotechnology",

    description:
      "Early-stage grant-in-aid programme supporting innovative biotechnology ideas from ideation to proof of concept. Provides up to ₹50 lakh for eligible projects with a duration of up to 18 months.",

    fundingMin: 0,
    fundingMax: 5000000,
    currency: "INR",

    eligibleStages: ["Idea Stage", "Prototype"],

    eligibleIndustries: [
      "Biotechnology",
      "Healthcare",
      "Life Sciences",
      "Medical Devices"
    ],

    eligibleLocations: ["India"],

    eligibilityCriteria: [
      "The project must demonstrate biotechnology innovation and commercialisation potential.",
      "Applicants must satisfy the applicable company or individual eligibility requirements.",
      "Company applicants may need a functional R&D laboratory or incubation support.",
      "The project must comply with the current BIG scheme guidelines."
    ],

    requiredDocuments: [
      "Project proposal",
      "Applicant and company information",
      "Technical project details",
      "Financial information",
      "Supporting documents required by the current call"
    ],

    deadline: null,

    applicationUrl: "https://birac.nic.in/",
    sourceUrl: "https://birac.nic.in/big.php",

    verificationStatus: "Pending",
    applicationStatus: "Unknown",
    sourceType: "Official",

    verificationNotes:
      "Official BIRAC scheme page describes grant-in-aid support up to ₹50 lakh for up to 18 months. Current application window and complete eligibility requirements require further verification.",

    lastVerifiedAt: null,
    isActive: true
  },

  // 2. BIRAC INCUBATOR SEED FUND
  {
    name: "BIRAC Incubator SEED Fund",
    type: "Government",
    provider: "BIRAC - Department of Biotechnology",

    description:
      "Equity-based funding support for eligible biotechnology startups through participating BIRAC-supported BioNEST incubators. Support can reach ₹30 lakh per startup against equity or equity-like instruments.",

    fundingMin: 0,
    fundingMax: 3000000,
    currency: "INR",

    eligibleStages: [
      "MVP",
      "Early Stage"
    ],

    eligibleIndustries: [
      "Biotechnology",
      "Healthcare",
      "Life Sciences",
      "Medical Devices"
    ],

    eligibleLocations: ["India"],

    eligibilityCriteria: [
      "Designed for eligible biotechnology startups.",
      "Funding is provided through participating BioNEST incubators.",
      "Investment is equity-based or through equity-like instruments.",
      "Startup eligibility and investment terms depend on the participating incubator."
    ],

    requiredDocuments: [
      "Company registration details",
      "Founder information",
      "Business plan",
      "Technology or product details",
      "Financial projections",
      "Documents requested by the participating incubator"
    ],

    deadline: null,

    applicationUrl: "https://www.birac.nic.in/seedFundNew.php",
    sourceUrl: "https://birac.nic.in/webcontent/equity_schemes_19_09_2024.pdf",

    verificationStatus: "Pending",
    applicationStatus: "Unknown",
    sourceType: "Official",

    verificationNotes:
      "Official BIRAC material describes SEED support up to ₹30 lakh per startup against equity or equity-like instruments. Current participating incubators and application availability need verification.",

    lastVerifiedAt: null,
    isActive: true
  },

  // 3. ANTLER INDIA RESIDENCY
  {
    name: "Antler India Residency",
    type: "Private",
    provider: "Antler India",

    description:
      "Early-stage startup investment programme supporting ambitious founders. Antler India describes an investment of up to ₹4 crore for 11% equity, subject to selection and applicable investment terms.",

    fundingMin: 0,
    fundingMax: 40000000,
    currency: "INR",

    eligibleStages: [
      "Idea Stage",
      "Prototype",
      "Early Stage"
    ],

    eligibleIndustries: [
      "Artificial Intelligence"
    ],

    eligibleLocations: ["India"],

    eligibilityCriteria: [
      "Designed for ambitious early-stage founders and founding teams.",
      "Investment is subject to Antler's selection process.",
      "Founders must satisfy the applicable programme requirements.",
      "Investment terms and residency participation must be confirmed directly with Antler."
    ],

    requiredDocuments: [
      "Founder information",
      "Startup idea or company details",
      "Business and product information",
      "Pitch deck, where applicable"
    ],

    deadline: null,

    applicationUrl: "https://india.antler.co/",
    sourceUrl: "https://india.antler.co/",

    verificationStatus: "Pending",
    applicationStatus: "Upcoming",
    sourceType: "Official",

    verificationNotes:
      "Official Antler India website describes the investment terms and says the next residency will be announced soon. No confirmed next residency date has been recorded.",

    lastVerifiedAt: null,
    isActive: true
  },

  // 4. SURGE BY PEAK XV
  {
    name: "Surge by Peak XV",
    type: "Private",
    provider: "Peak XV Partners",

    description:
      "Startup investment and accelerator programme supporting ambitious founders across sectors. Applications are accepted on a rolling basis, subject to the programme's evaluation and selection process.",

    currency: "INR",

    eligibleStages: [
      "Idea Stage",
      "Prototype",
      "MVP",
      "Early Stage",
      "Growth Stage"
    ],

    eligibleIndustries: [],

    eligibleLocations: ["India"],

    eligibilityCriteria: [
      "Applicants are evaluated based on founding team strength and market opportunity.",
      "Product differentiation and founder-market fit are considered.",
      "Launched startups may be evaluated on traction and customer engagement.",
      "Final selection and investment terms are determined by Peak XV."
    ],

    requiredDocuments: [
      "Founder information",
      "Company information",
      "Business description",
      "Founder LinkedIn profiles",
      "Pitch deck or product demonstration",
      "Traction metrics, where applicable"
    ],

    deadline: null,

    applicationUrl: "https://surge.peakxv.com/apply",
    sourceUrl: "https://surge.peakxv.com/reach-out",

    verificationStatus: "Pending",
    applicationStatus: "Open",
    sourceType: "Official",

    verificationNotes:
      "Official Surge application page describes rolling applications. Full eligibility and investment terms must be confirmed during evaluation.",

    lastVerifiedAt: null,
    isActive: true
  },

  // 5. NIDHI PRAYAS 2.0
  
{
  name: "NIDHI PRAYAS 2.0",
  type: "Government",
  provider: "Department of Science and Technology (DST), Government of India",

  description:
    "Prototype development grant supporting individual innovators and early-stage startups. Funding is available up to ₹20 lakh through PRAYAS Centres and up to ₹40 lakh through Advanced PRAYAS Centres, subject to eligibility and selection. Project duration is up to 15 months.",

  fundingMin: 0,
  fundingMax: 4000000,
  currency: "INR",

  eligibleStages: [
    "Idea Stage",
    "Prototype",
    "MVP"
  ],

  eligibleIndustries: [
    "Deep Technology",
    "Artificial Intelligence",
    "Robotics",
    "Healthcare",
    "Medical Devices",
    "Digital Agriculture",
    "Manufacturing",
    "Energy",
    "Assistive Devices",
    "Other"
  ],

  eligibleLocations: ["India"],

  eligibilityCriteria: [
    "Supports individual innovators and early-stage startups developing prototypes or advanced prototypes with commercialisation potential.",
    "PRAYAS Centres provide funding up to ₹20 lakh, while Advanced PRAYAS Centres provide funding up to ₹40 lakh.",
    "Startup applicants must be incorporated in India for no more than five years as of the application date.",
    "At least 51% of startup equity must be held by Indian citizens.",
    "Startup annual turnover must not exceed ₹1 crore in any financial year since incorporation.",
    "Individual innovators and startup founders must be at least 18 years old.",
    "Applicants must demonstrate ownership or licensed rights to use the intellectual property underlying the proposed prototype.",
    "Products that have crossed the MVP stage are not eligible.",
    "Pure software development, e-commerce, service solutions and app-based solutions are excluded.",
    "Applicants receiving more than ₹40 lakh cumulatively in government grant funding are not eligible.",
    "Applicants must disclose previous funding and cannot receive parallel NIDHI-EIR support for the same or similar idea.",
    "Final eligibility and funding are subject to official guidelines and centre-level evaluation."
  ],

  requiredDocuments: [
    "Innovator or founder identity and age proof",
    "Indian citizenship proof",
    "Startup incorporation documents, where applicable",
    "Startup ownership and shareholding details",
    "Financial and turnover information, where applicable",
    "Innovation and prototype proposal",
    "Technical and product details",
    "Intellectual property ownership or usage evidence",
    "Previous funding disclosure",
    "Institutional NOC, where applicable"
  ],

  deadline: null,

  applicationUrl: "https://nidhi-prayas.org/innovators/",
  sourceUrl: "https://nidhi.dst.gov.in/prayas2-0/",

  verificationStatus: "Pending",
  applicationStatus: "Unknown",
  sourceType: "Official",

  verificationNotes:
    "Official DST and NIDHI PRAYAS 2.0 sources confirm PC funding up to ₹20 lakh and APC funding up to ₹40 lakh, with a project duration of up to 15 months. Startup eligibility includes a maximum five-year incorporation period, at least 51% Indian ownership and annual turnover not exceeding ₹1 crore. Current availability of applications through participating centres requires confirmation.",

  lastVerifiedAt: null,
  isActive: true
},

{
  name: "NIDHI Seed Support Program (NIDHI-SSP)",
  type: "Government",
  provider: "Department of Science and Technology (DST), Government of India",

  description:
    "Early-stage seed funding programme supporting technology-driven startups through eligible DST-supported Technology Business Incubators and Science and Technology Entrepreneurs Parks. Eligible startups may receive support up to ₹1 crore through debt, equity or equity-linked instruments.",

  fundingMin: 0,
  fundingMax: 10000000,
  currency: "INR",

  eligibleStages: [
    "MVP",
    "Early Stage",
    "Seed Stage"
  ],

  eligibleIndustries: [
    "Artificial Intelligence",
    "Deep Technology",
    "Biotechnology",
    "Healthcare",
    "Agriculture",
    "Manufacturing",
    "Robotics",
    "Energy",
    "Other"
  ],

  eligibleLocations: ["India"],

  eligibilityCriteria: [
    "The applicant must be an Indian registered startup.",
    "DPIIT recognition is specified in the Startup India programme playbook.",
    "The startup must have completed at least three months of association with an eligible STEP or TBI.",
    "At least 51% of the startup shareholding must be held by Indian promoters.",
    "The startup should demonstrate a validated value proposition and clear unique selling proposition.",
    "The programme supports proof of concept, product development, testing, trials, market entry and commercialisation.",
    "Funding is provided through debt, equity or equity-linked instruments, depending on the incubator's decision.",
    "Final eligibility and funding terms are determined by the implementing incubator."
  ],

  requiredDocuments: [
    "Company incorporation certificate",
    "DPIIT recognition certificate, where applicable",
    "Founder identity details",
    "Shareholding pattern",
    "Incubator association or residency proof",
    "Business plan and pitch deck",
    "Product and technology details",
    "Customer validation evidence",
    "Financial projections",
    "Previous funding details"
  ],

  deadline: null,

  applicationUrl: "https://nidhi.dst.gov.in/nidhissp/",
  sourceUrl: "https://nidhi.dst.gov.in/nidhissp/",

  verificationStatus: "Pending",
  applicationStatus: "Unknown",
  sourceType: "Official",

  verificationNotes:
    "Official DST NIDHI-SSP information specifies maximum startup support of ₹100 lakh through eligible incubators. Funding may be provided through debt, equity or equity-linked instruments. Startup eligibility includes incubator association and Indian promoter shareholding requirements. Current application availability must be confirmed with participating incubators.",

  lastVerifiedAt: null,
  isActive: true
}


];

async function seedFunding() {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is missing from the backend .env file.");
    }

    await mongoose.connect(process.env.MONGODB_URI);

    console.log("Connected to MongoDB Atlas.\n");

    for (const record of fundingRecords.filter(
  (item) => item.name === "NIDHI Seed Support Program (NIDHI-SSP)"
)) {
      await FundingOpportunity.updateOne(
        {
          name: record.name
        },
        {
          $set: record
        },
        {
          upsert: true,
          runValidators: true
        }
      );

      console.log(`Processed: ${record.name}`);
    }

    const total = await FundingOpportunity.countDocuments();

    console.log("\nFunding database seeding completed!");
    console.log(`Records processed: ${fundingRecords.length}`);
    console.log(`Total funding records in database: ${total}`);

  } catch (error) {
    console.error("\nSeeding error:", error.message);
    process.exitCode = 1;

  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
      console.log("MongoDB connection closed.");
    }
  }
}

seedFunding();
