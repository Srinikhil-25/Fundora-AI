<!--
  Fundora AI — README
  Built with React, Node.js, MongoDB Atlas and IBM watsonx.ai Granite.
-->

<div align="center">

<img src="https://img.shields.io/badge/FUNDORA-AI-7654E8?style=for-the-badge&labelColor=142B55" alt="Fundora AI" />

# 🚀 Fundora AI
### AI-Powered Startup Grant & Funding Finder

**Discover funding opportunities. Understand eligibility. Move your startup forward.**

<p>
  <a href="https://fundora-ai-eight.vercel.app/"><img src="https://img.shields.io/badge/🌐_Live_Demo-Visit_Fundora_AI-7654E8?style=for-the-badge" alt="Live Demo"></a>
  <a href="https://github.com/Srinikhil-25/Fundora-AI"><img src="https://img.shields.io/badge/GitHub-Repository-142B55?style=for-the-badge&logo=github" alt="GitHub Repository"></a>
  <a href="https://fundora-ai-8km2.onrender.com/api/health"><img src="https://img.shields.io/badge/API-Health_Check-2E9D74?style=for-the-badge" alt="API Health"></a>
</p>

<img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React">
<img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite">
<img src="https://img.shields.io/badge/Node.js-Backend-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js">
<img src="https://img.shields.io/badge/Express.js-API-000000?style=flat-square&logo=express&logoColor=white" alt="Express">
<img src="https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white" alt="MongoDB">
<img src="https://img.shields.io/badge/IBM_Granite-watsonx.ai-0F62FE?style=flat-square&logo=ibm&logoColor=white" alt="IBM Granite">

</div>

---

## 💡 About the Project

**Fundora AI** is an AI-powered startup funding discovery platform designed to help founders explore grants, funding programmes and investment opportunities in India.

The platform combines startup profile information, a structured funding database, matching logic and **IBM Granite through watsonx.ai** to provide contextual funding guidance.

It also includes an administrator workspace for reviewing funding records, managing verification status and maintaining an audit history.

## ✨ Key Features

| Feature | What it does |
|---|---|
| 🧾 **Startup Profiling** | Collects startup identity, industry, stage, location, business model, team size and funding requirements. |
| 🎯 **Funding Matchmaking** | Evaluates funding opportunities against the submitted startup profile and returns match information. |
| 🔎 **Funding Explorer** | Browse, search and filter funding programmes and review their recorded details. |
| 🤖 **AI Funding Assistant** | Uses IBM Granite to answer questions with startup profile context and funding records retrieved from MongoDB. |
| 🛡️ **Admin Verification** | Allows an administrator to review funding records and update verification and application statuses. |
| 🧾 **Verification Audit History** | Records administrator review actions and status changes for traceability. |

## 🖥️ Application Preview

> Screenshots below are displayed from the deployed application. Open the live demo to explore the current interface.

### 🏠 Home Page
<a href="https://fundora-ai-eight.vercel.app/">
  <img src="https://fundora-ai-eight.vercel.app/" alt="Fundora AI live application" width="100%">
</a>

### 🎯 Funding Results
Explore profile-based funding recommendations in the live application:
[Open Funding Results](https://fundora-ai-eight.vercel.app/funding-results)

### 🔎 Funding Explorer
Browse the funding opportunities stored in the application:
[Open Funding Explorer](https://fundora-ai-eight.vercel.app/funding-explorer)

### 🤖 AI Funding Assistant
Chat with Fundora AI:
[Open AI Chat](https://fundora-ai-eight.vercel.app/chat)

> **Adding repository screenshots:** Place approved screenshots inside `docs/screenshots/` and update this section with relative image paths such as `![Funding Explorer](docs/screenshots/funding-explorer.png)`. Do not commit screenshots containing administrator credentials, API keys, tokens or private data.

## 🧰 Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, React Router |
| UI and interactions | CSS, Framer Motion, Lucide React |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| AI service | IBM watsonx.ai – IBM Granite |
| Authentication | IBM Cloud IAM, JWT, bcryptjs |
| HTTP requests | Axios, Fetch API |
| Deployment | Vercel (frontend), Render (backend) |
| Version control | Git and GitHub |

## 🏗️ Architecture

```text
                 ┌───────────────────────────┐
                 │       Founder / User      │
                 └─────────────┬─────────────┘
                               │
                               ▼
                 ┌───────────────────────────┐
                 │ React + Vite Frontend     │
                 │ Vercel Deployment         │
                 └─────────────┬─────────────┘
                               │ REST API
                               ▼
                 ┌───────────────────────────┐
                 │ Node.js + Express Backend │
                 │ Render Deployment         │
                 └───────┬───────────┬───────┘
                         │           │
              ┌──────────▼───┐   ┌───▼────────────────┐
              │ MongoDB Atlas│   │ IBM watsonx.ai     │
              │ Funding data │   │ IBM Granite        │
              │ Audit history│   │ AI responses       │
              └──────────────┘   └────────────────────┘
```

## 🔄 How It Works

1. **Create a startup profile** – enter the startup's details and funding requirements.
2. **Explore funding** – browse programmes available in the application database.
3. **Find matches** – the backend evaluates opportunities against the startup profile.
4. **Ask Fundora AI** – IBM Granite receives the user's question, profile context and active funding records retrieved from MongoDB.
5. **Review information** – view verification and application status separately; confirm eligibility and current availability with the official programme source.
6. **Admin review** – an administrator can manage funding verification and review history.

## ⚙️ Run Locally

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or a MongoDB connection URI
- IBM Cloud / watsonx.ai credentials for AI chat functionality

### 1. Clone the repository

```bash
git clone https://github.com/Srinikhil-25/Fundora-AI.git
cd Fundora-AI
```

### 2. Configure the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder. Add your own values locally:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string

IBM_CLOUD_API_KEY=your_ibm_cloud_api_key
WATSONX_PROJECT_ID=your_watsonx_project_id
WATSONX_URL=your_watsonx_endpoint
WATSONX_MODEL_ID=ibm/granite-4-h-small
WATSONX_API_VERSION=your_api_version

ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD_HASH=your_bcrypt_password_hash
JWT_SECRET=your_long_random_secret
```

Start the backend using the entry point:

```bash
node server.js
```

The API runs locally at `http://localhost:5000` unless another port is configured.

### 3. Configure the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Vite will print the local frontend URL in the terminal (commonly `http://localhost:5173`).

### 4. Create a production build

From the frontend folder:

```bash
npm run build
```

## 🌐 Live Deployment

| Service | Link |
|---|---|
| 🌍 Frontend | [fundora-ai-eight.vercel.app](https://fundora-ai-eight.vercel.app/) |
| ⚙️ Backend | [fundora-ai-8km2.onrender.com](https://fundora-ai-8km2.onrender.com/) |
| ❤️ Backend health | [API health endpoint](https://fundora-ai-8km2.onrender.com/api/health) |

The Render free instance may spin down after inactivity, so the first request after a period of inactivity can take longer.

## 🔐 Security Notes

- Never commit `.env` files, API keys, database connection strings, JWT secrets, password hashes or access tokens.
- Configure production secrets in the hosting provider's environment-variable settings.
- Use a strong administrator password and keep administrator credentials private.
- Funding verification status and application status are separate fields.
- A displayed match score is not a guarantee of programme eligibility or funding approval. Always confirm current requirements and application availability using the official programme source.

## 📁 Repository Structure

```text
Fundora-AI/
├── backend/
│   ├── models/
│   ├── routes/          # if present in your local setup
│   ├── utils/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
└── README.md
```

## 🎓 Project Context

Developed as an academic project under the IBM SkillsBuild / AICTE internship problem statement:

**AI Grant and Funding Finder for Startups**

## 🙌 Acknowledgements

- IBM SkillsBuild and IBM watsonx.ai
- IBM Granite
- MongoDB Atlas
- React, Vite, Node.js and Express communities

---

<div align="center">

### 💜 Built to help startup ideas find their next opportunity.

**Fundora AI · Intelligent Startup Funding Discovery**

[🌐 Live Demo](https://fundora-ai-eight.vercel.app/) · [💻 GitHub](https://github.com/Srinikhil-25/Fundora-AI)

</div>
