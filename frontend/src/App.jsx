
import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Search,
  ShieldCheck,
  TrendingUp,
  Globe2,
  BrainCircuit,
  Zap,
  Menu,
  CircleDollarSign,
  Rocket,
  UserRoundPlus,
  ChartNoAxesCombined,
  Compass,
  Bot
} from "lucide-react";

import "./App.css";

const features = [
  {
    icon: Search,
    title: "Smart Funding Discovery",
    description:
      "Discover relevant startup grants and funding opportunities based on your startup profile."
  },
  {
    icon: ShieldCheck,
    title: "Eligibility Intelligence",
    description:
      "Understand funding requirements, eligibility conditions and application criteria."
  },
  {
    icon: TrendingUp,
    title: "Funding Insights",
    description:
      "Compare funding amounts, application deadlines and opportunities."
  }
];

const quickLinks = [
  {
    icon: UserRoundPlus,
    title: "Startup Profile",
    description: "Create or update your startup details.",
    link: "/startup-profile"
  },
  {
    icon: ChartNoAxesCombined,
    title: "Funding Results",
    description: "View funding matches for your startup.",
    link: "/funding-results"
  },
  {
    icon: Compass,
    title: "Funding Explorer",
    description: "Browse all available programmes.",
    link: "/funding-explorer"
  },
  {
    icon: Bot,
    title: "AI Assistant",
    description: "Ask Fundora AI your funding questions.",
    link: "/chat"
  }
];

function App() {
  const handleFundingSearch = () => {
    const profile = localStorage.getItem("fundoraStartupProfile");

    if (profile) {
      window.location.href = "/funding-results";
    } else {
      window.location.href = "/startup-profile";
    }
  };

  return (
    <main className="app">

      {/* NAVIGATION */}

      <nav className="navbar">

        <a className="brand" href="/">
          <span className="brand-icon">
            <BrainCircuit />
          </span>
          FUNDORA <span className="brand-ai">AI</span>
        </a>

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#how">How it works</a>
          <a href="#about">About</a>
        </div>

        <a href="/startup-profile" className="nav-button">
          Explore Platform <ArrowRight size={17} />
        </a>

        <button
          className="mobile-menu"
          aria-label="Open menu"
          onClick={() => {
            document.querySelector(".nav-links")?.classList.toggle("mobile-open");
          }}
        >
          <Menu />
        </button>

      </nav>

      {/* HERO SECTION */}

      <section className="hero">

        <div className="hero-content">

          <motion.div
            className="eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Sparkles size={16} />
            INTELLIGENT STARTUP FUNDING
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Your next big idea
            <br />
            deserves
            <br />
            <span>funding.</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Discover grants, unlock funding opportunities and
            navigate your startup journey with an intelligent
            AI-powered funding assistant.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >

            <a href="/startup-profile" className="primary-button">
              Explore opportunities
              <ArrowRight size={18} />
            </a>

            <a href="#how" className="secondary-button">
              Discover how it works
            </a>

          </motion.div>

          <div className="trust-line">
            <ShieldCheck size={17} />
            Built for founders. Powered by intelligent AI.
          </div>

        </div>

        {/* ANIMATED VISUAL */}

        <motion.div
          className="visual-area"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >

          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>
          <div className="orbit orbit-three"></div>

          <motion.div
            className="core"
            animate={{
              y: [0, -15, 0],
              rotateY: [0, 12, 0]
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >

            <div className="core-inner">
              <BrainCircuit size={75} strokeWidth={1.3} />
              <span>FUNDORA AI</span>
              <small>INTELLIGENCE ENGINE</small>
            </div>

          </motion.div>

          <motion.div
            className="float-card card-one"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <CircleDollarSign />
            <div>
              <strong>Funding Discovery</strong>
              <small>Explore opportunities</small>
            </div>
          </motion.div>

          <motion.div
            className="float-card card-two"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
          >
            <ShieldCheck />
            <div>
              <strong>Smart Matching</strong>
              <small>Eligibility analysis</small>
            </div>
          </motion.div>

          <motion.div
            className="float-card card-three"
            animate={{ y: [0, -9, 0] }}
            transition={{ duration: 3.5, repeat: Infinity }}
          >
            <Rocket />
            <div>
              <strong>Startup Growth</strong>
              <small>Move forward</small>
            </div>
          </motion.div>

          <div className="glow"></div>

        </motion.div>

      </section>

      {/* QUICK ACCESS */}

      <section className="quick-access-section">

        <div className="section-heading">
          <span>YOUR FUNDORA WORKSPACE</span>
          <h2>Everything you need, <span>in one place.</span></h2>
          <p>
            Access your startup profile, funding recommendations
            and intelligent funding tools.
          </p>
        </div>

        <div className="quick-access-grid">

          {quickLinks.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.a
                href={item.link}
                className="quick-access-card"
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                whileHover={{ y: -7 }}
              >

                <div className="quick-access-icon">
                  <Icon size={25} />
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <span className="quick-access-link">
                  Open workspace <ArrowRight size={16} />
                </span>

              </motion.a>
            );
          })}

        </div>

      </section>

      {/* FUNDING SEARCH */}

      <section className="search-section">

        <div className="search-heading">
          <span>YOUR FUNDING JOURNEY STARTS HERE</span>
          <h2>What are you building?</h2>
          <p>
            Tell us about your startup. Discover funding possibilities.
          </p>
        </div>

        <div className="search-box">

          <Search size={22} />

          <input
            type="text"
            placeholder="e.g. An AI healthcare startup in India..."
            onKeyDown={(e) => {
              if (e.key === "Enter") handleFundingSearch();
            }}
          />

          <button onClick={handleFundingSearch}>
            Find funding <ArrowRight size={17} />
          </button>

        </div>

        <p className="search-note">
          <Sparkles size={14} />
          Personalized funding discovery powered by Fundora AI.
        </p>

      </section>

      {/* FEATURES */}

      <section className="features-section" id="features">

        <div className="section-heading">
          <span>BUILT FOR AMBITIOUS FOUNDERS</span>
          <h2>
            Funding intelligence, <span>reimagined.</span>
          </h2>
          <p>
            From discovering opportunities to preparing applications.
          </p>
        </div>

        <div className="feature-grid">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                className="feature-card"
                key={feature.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >

                <div className="feature-icon">
                  <Icon size={25} />
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>

                <a
                  href="/funding-explorer"
                  className="feature-link"
                >
                  Explore capability <ArrowRight size={15} />
                </a>

              </motion.div>
            );
          })}

        </div>

      </section>

      {/* HOW IT WORKS */}

      <section className="how-section" id="how">

        <div>
          <span>THE INTELLIGENCE BEHIND THE PLATFORM</span>

          <h2>
            From startup idea to funding direction.
          </h2>

          <p>
            Fundora AI combines IBM Granite-powered reasoning,
            funding information retrieval and eligibility analysis
            to help founders make informed decisions.
          </p>

        </div>

        <div className="how-visual">

          <div>
            <BrainCircuit />
            Understand your startup
          </div>

          <ArrowRight />

          <div>
            <Globe2 />
            Discover opportunities
          </div>

          <ArrowRight />

          <div>
            <Zap />
            Evaluate eligibility
          </div>

        </div>

      </section>

      {/* FOOTER */}

      <footer id="about">

        <a className="brand" href="/">
          <span className="brand-icon">
            <BrainCircuit />
          </span>
          FUNDORA <span className="brand-ai">AI</span>
        </a>

        <p>
          Intelligent funding discovery for the next generation of founders.
        </p>

        <small>
          AICTE 2026 · IBM SkillsBuild Project
        </small>

      </footer>

    </main>
  );
}

export default App;
