
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BrainCircuit,
  Building2,
  MapPin,
  Rocket,
  Wallet,
  Users,
  CheckCircle2,
  Sparkles
} from "lucide-react";
import "./StartupProfile.css";

const initialData = {
  startupName: "",
  description: "",
  industry: "",
  stage: "",
  country: "India",
  state: "",
  fundingAmount: "",
  businessModel: "",
  teamSize: ""
};

const steps = [
  { title: "Startup Identity", subtitle: "Tell us about your business." },
  { title: "Business Details", subtitle: "Help us understand your industry." },
  { title: "Funding Requirements", subtitle: "What kind of funding are you looking for?" },
  { title: "Review Profile", subtitle: "Check your information before continuing." }
];

export default function StartupProfile() {
  const [step, setStep] = useState(() => {
  return Number(localStorage.getItem("fundoraProfileStep")) || 0;
});
  const [data, setData] = useState(() => {
  const savedProfile = localStorage.getItem("fundoraStartupProfile");

  return savedProfile ? JSON.parse(savedProfile) : initialData;
});
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const update = (field, value) => {
    setData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const validate = () => {
    const nextErrors = {};

    if (step === 0) {
      if (!data.startupName.trim()) nextErrors.startupName = "Enter your startup name.";
      if (!data.description.trim()) nextErrors.description = "Describe your startup.";
    }

    if (step === 1) {
      if (!data.industry) nextErrors.industry = "Select an industry.";
      if (!data.stage) nextErrors.stage = "Select your startup stage.";
      if (!data.state.trim()) nextErrors.state = "Enter your state or region.";
      if (!data.businessModel) nextErrors.businessModel = "Select your business model.";
    }

    if (step === 2) {
      if (!data.fundingAmount) nextErrors.fundingAmount = "Select your funding requirement.";
      if (!data.teamSize) nextErrors.teamSize = "Select your team size.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const nextStep = () => {
  if (!validate()) return;

  setStep((prev) => {
    const next = Math.min(prev + 1, 3);
    localStorage.setItem("fundoraProfileStep", String(next));
    return next;
  });
};

  const previousStep = () => {
  setErrors({});

  setStep((prev) => {
    const next = Math.max(prev - 1, 0);
    localStorage.setItem("fundoraProfileStep", String(next));
    return next;
  });
};

 
const submitProfile = () => {
  const profile = {
    ...data,
    createdAt: new Date().toISOString()
  };

  localStorage.setItem(
    "fundoraStartupProfile",
    JSON.stringify(profile)
  );

  localStorage.setItem("fundoraProfileStep", "0");

  window.location.href = "/funding-results";
};

  const inputField = (label, field, placeholder, multiline = false) => (
    <div className="profile-field">
      <label htmlFor={field}>{label}</label>

      {multiline ? (
        <textarea
          id={field}
          value={data[field]}
          onChange={(e) => update(field, e.target.value)}
          placeholder={placeholder}
          rows={4}
        />
      ) : (
        <input
          id={field}
          value={data[field]}
          onChange={(e) => update(field, e.target.value)}
          placeholder={placeholder}
        />
      )}

      {errors[field] && <span className="field-error">{errors[field]}</span>}
    </div>
  );

  const selectField = (label, field, placeholder, options) => (
    <div className="profile-field">
      <label htmlFor={field}>{label}</label>

      <select
        id={field}
        value={data[field]}
        onChange={(e) => update(field, e.target.value)}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>

      {errors[field] && <span className="field-error">{errors[field]}</span>}
    </div>
  );

  if (submitted) {
    return (
      <main className="profile-page">
        <motion.div
          className="profile-success"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="success-icon"><CheckCircle2 size={48} /></div>
          <span className="profile-eyebrow">PROFILE CREATED</span>
          <h1>Your startup profile is ready.</h1>
          <p>
  Your startup profile has been saved successfully.
  Fundora AI is ready to evaluate funding opportunities
  based on your profile.
</p>
          <button
  className="profile-primary"
  onClick={() => window.location.href = "/funding-results"}
>
  View Funding Results <ArrowRight size={18} />
</button>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="profile-page">
      <header className="profile-header">
        <a href="/" className="profile-brand">
          <span className="profile-brand-icon"><BrainCircuit /></span>
          FUNDORA <span>AI</span>
        </a>
        <div className="profile-secure"><Sparkles size={15} /> Startup onboarding</div>
      </header>

      <div className="profile-layout">
        <aside className="profile-sidebar">
          <span className="profile-eyebrow">YOUR FUNDING JOURNEY</span>
          <h1>Let's understand your <span>big idea.</span></h1>
          <p>
            A detailed startup profile helps Fundora identify funding
            opportunities that are relevant to your business.
          </p>

          <div className="profile-progress-list">
            {steps.map((item, index) => (
              <div className={`progress-step ${index === step ? "active" : ""} ${index < step ? "completed" : ""}`} key={item.title}>
                <div className="progress-number">
                  {index < step ? <CheckCircle2 size={18} /> : index + 1}
                </div>
                <div>
                  <strong>{item.title}</strong>
                  <small>{item.subtitle}</small>
                </div>
              </div>
            ))}
          </div>

          <div className="profile-sidebar-note">
            <BrainCircuit size={22} />
            <span>Your information will help personalize AI-powered funding discovery.</span>
          </div>
        </aside>

        <section className="profile-form-card">
          <div className="profile-form-top">
            <div>
              <span className="profile-eyebrow">STEP {step + 1} OF 4</span>
              <h2>{steps[step].title}</h2>
              <p>{steps[step].subtitle}</p>
            </div>
            <div className="profile-step-icon">
              {step === 0 && <Building2 />}
              {step === 1 && <Rocket />}
              {step === 2 && <Wallet />}
              {step === 3 && <CheckCircle2 />}
            </div>
          </div>

          <div className="profile-progress-bar">
            <span style={{ width: `${((step + 1) / 4) * 100}%` }} />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              className="profile-fields"
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.22 }}
            >
              {step === 0 && (
                <>
                  {inputField("Startup name", "startupName", "e.g. NovaTech Solutions")}
                  {inputField("What does your startup do?", "description", "Describe your product, service and the problem it solves...", true)}
                </>
              )}

              {step === 1 && (
                <>
                  {selectField("Industry / Domain", "industry", "Choose your industry", [
                    "Artificial Intelligence",
                    "Agriculture",
                    "Healthcare",
                    "Education",
                    "FinTech",
                    "E-commerce",
                    "Clean Energy",
                    "Manufacturing",
                    "Social Impact",
                    "Other"
                  ])}
                  {selectField("Startup stage", "stage", "Choose your current stage", [
                    "Idea Stage",
                    "Prototype",
                    "MVP",
                    "Early Stage",
                    "Growth Stage"
                  ])}
                  {inputField("Country", "country", "India")}
                  {inputField("State / Region", "state", "e.g. Andhra Pradesh")}
                  {selectField("Business model", "businessModel", "Choose business model", [
                    "B2B",
                    "B2C",
                    "B2B2C",
                    "Subscription",
                    "Marketplace",
                    "Other"
                  ])}
                </>
              )}

              {step === 2 && (
                <>
                  {selectField("Funding requirement", "fundingAmount", "Select required amount", [
                    "Below ₹5 Lakhs",
                    "₹5 Lakhs – ₹10 Lakhs",
                    "₹10 Lakhs – ₹25 Lakhs",
                    "₹25 Lakhs – ₹50 Lakhs",
                    "₹50 Lakhs – ₹1 Crore",
                    "Above ₹1 Crore"
                  ])}
                  {selectField("Current team size", "teamSize", "Select team size", [
                    "Solo Founder",
                    "2–5 Members",
                    "6–10 Members",
                    "11–25 Members",
                    "More than 25 Members"
                  ])}
                </>
              )}

              {step === 3 && (
                <div className="profile-review">
                  <div className="review-heading"><CheckCircle2 /> Your startup information</div>
                  {[
                    ["Startup name", data.startupName],
                    ["Description", data.description],
                    ["Industry", data.industry],
                    ["Startup stage", data.stage],
                    ["Country", data.country],
                    ["State / Region", data.state],
                    ["Business model", data.businessModel],
                    ["Funding requirement", data.fundingAmount],
                    ["Team size", data.teamSize]
                  ].map(([label, value]) => (
                    <div className="review-row" key={label}>
                      <span>{label}</span>
                      <strong>{value || "Not provided"}</strong>
                    </div>
                  ))}
                  <p className="review-disclaimer">
                    Please verify these details. We will use this profile
                    to personalize funding recommendations.
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="profile-form-actions">
            {step > 0 ? (
              <button className="profile-back" onClick={previousStep}>
                <ArrowLeft size={17} /> Back
              </button>
            ) : <span />}

            {step < 3 ? (
              <button className="profile-primary" onClick={nextStep}>
                Continue <ArrowRight size={17} />
              </button>
            ) : (
              <button className="profile-primary" onClick={submitProfile}>
                Save startup profile <CheckCircle2 size={17} />
              </button>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
