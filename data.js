window.PORTFOLIO_DATA = {
  sections: [
    { id: "hero", label: "home" },
    { id: "about", label: "about" },
    { id: "projects", label: "work" },
    { id: "experience", label: "journey" },
    { id: "skills", label: "stack" },
    { id: "contact", label: "contact" }
  ],

  projects: [
    {
      id: "studyanchor-ai",
      badge: "FEATURED · AI EDTECH",
      accent: "cyan",
      featured: true,
      title: "StudyAnchor AI",
      languages: "Python · JavaScript · HTML",
      summaryParts: [
        { text: "An interactive AI study tutor built for the " },
        { text: "Edvinci AI Hackathon 2026 (PS-01)", bold: true },
        {
          text:
            " that turns any study material into active comprehension checks, grading typed answers directly from the learner's notes."
        }
      ],
      tags: ["Python", "JavaScript", "HTML5", "FastAPI", "Vercel"],
      highlights: [
        "Built for the Edvinci AI Hackathon 2026 under the AI for Learning (PS-01) track.",
        "Generates focused questions strictly from user-provided study material instead of generic chatbot replies.",
        "Evaluates typed answers via a Render-hosted Python API paired with a Vercel frontend."
      ],
      liveUrl: "https://studyanchorai-studyanchor-frontend.vercel.app",
      repoUrl: "https://github.com/ayush04082011-source/StudyAnchorAI"
    },
    {
      id: "smartbuy-sale-ai",
      badge: "FULL-STACK · AI COMMERCE",
      accent: "purple",
      featured: false,
      title: "SmartBuy & Sale AI",
      languages: "JavaScript · HTML · Python · CSS",
      summaryParts: [
        { text: "An India-first AI buying & selling intelligence SPA comparing prices across " },
        { text: "Amazon India, Flipkart, and Meesho", bold: true },
        { text: " with true checkout math and " },
        { text: "BUY_NOW / WAIT", bold: true },
        { text: " pricing guidance." }
      ],
      tags: ["JavaScript", "Python", "FastAPI", "Scikit-Learn", "HTML5/CSS3"],
      highlights: [
        "Side-by-side platform pricing comparison computing real checkout cost (listed price - discount + shipping).",
        "Architected to integrate with an async FastAPI REST backend and Scikit-Learn ML pipelines.",
        "Supports multi-role Buyer & MSME Seller flows with JWT-oriented session handling."
      ],
      liveUrl: "",
      repoUrl: "https://github.com/ayush04082011-source/Smart_buy_sale_Ai"
    },
    {
      id: "weather-web",
      badge: "WEB APP · API",
      accent: "cyan",
      featured: false,
      title: "Weather Web",
      languages: "JavaScript · CSS · HTML",
      summaryParts: [
        { text: "A clean, responsive weather forecast app delivering " },
        { text: "real-time conditions", bold: true },
        { text: " and city search in a fast zero-framework interface." }
      ],
      tags: ["JavaScript", "CSS3", "HTML5", "Weather API"],
      highlights: [
        "Fetches live meteorological metrics and renders responsive condition cards.",
        "Lightweight vanilla frontend optimized for snappy mobile and desktop viewing."
      ],
      liveUrl: "",
      repoUrl: "https://github.com/ayush04082011-source/Weather-web"
    },
    {
      id: "tic-tac-toe",
      badge: "INTERACTIVE · GAME",
      accent: "purple",
      featured: false,
      title: "Tic-Tac-Toe",
      languages: "JavaScript · CSS · HTML",
      summaryParts: [
        { text: "An interactive browser " },
        { text: "Tic-Tac-Toe", bold: true },
        { text: " game with turn-state tracking, win/draw evaluation, and instant reset controls." }
      ],
      tags: ["JavaScript", "CSS3", "HTML5", "DOM Logic"],
      highlights: [
        "Clean board-state evaluation with automatic win and draw detection.",
        "Responsive touch-friendly board built with pure HTML, CSS, and JavaScript."
      ],
      liveUrl: "",
      repoUrl: "https://github.com/ayush04082011-source/TIC-TAC-TOE"
    }
  ],

  sphereSkills: [
    { label: "HTML5", tone: "cyan" },
    { label: "CSS3", tone: "white" },
    { label: "JavaScript", tone: "cyan" },
    { label: "React", tone: "cyan" },
    { label: "Tailwind CSS", tone: "purple" },
    { label: "Chart.js", tone: "white" },
    { label: "Python", tone: "cyan" },
    { label: "FastAPI", tone: "purple" },
    { label: "Java (DSA)", tone: "purple" },
    { label: "C++", tone: "white" },
    { label: "Gemini", tone: "cyan" },
    { label: "Claude", tone: "purple" },
    { label: "Antigravity", tone: "cyan" },
    { label: "ChatGPT", tone: "white" },
    { label: "Git & GitHub", tone: "white" }
  ]
};
