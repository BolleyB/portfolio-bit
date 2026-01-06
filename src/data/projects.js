export const projects = [
  {
    dex: "001",
    modelScale: 0.18,
    name: "SponsorForceGPT",
    types: ["AI", "SaaS"],
    impact: "Improved support response speed and consistency using RAG pipelines and vector search.",
    stack: ["FastAPI", "AstraDB", "OpenAI", "LlamaIndex"],
    role: "Lead Engineer — full-stack, data ingestion, embeddings, vector search, and AI orchestration",
    links: {
      github: "https://github.com/bolleyb/sponsorforcegpt",
      demo: "",
    },
    model: "/models/pokemon_basic_pokeball.glb",   // IMPORTANT: no 'public' in path
  },
  {
    dex: "002",
    modelScale: 0.8,
    name: "Used Car Price Predictor",
    types: ["ML", "Data"],
    impact: "Trained and tuned regression models to predict market pricing and evaluate performance metrics.",
    stack: ["Python", "scikit-learn", "Pandas"],
    role: "Machine Learning Engineer — feature engineering, model training, evaluation, and deployment",
    links: {
      github: "https://github.com/bolleyb/used-car-predictor",
      demo: "",
    },
    model: "/models/car.glb",
  },
];
