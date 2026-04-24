import React from 'react';
import ProjectCard from '../components/ProjectCard';
import { Terminal } from 'lucide-react';

const ProjectsPage = () => {
  // Updated with your actual resume projects
  const projects = [
  {
    title: "Presto: Document Creation Agent",
    description:
      "An AI-driven document creation platform integrating Google APIs and Gemini models to automate content generation. Reduced task time by 90% (10 min → 1 min) in a 50-user pilot while ensuring secure authentication via OAuth 2.0.",
    tags: ["React", "Vite", "Tailwind", "GenAI", "OAuth 2.0", "PostgreSQL"],
    githubLink: "https://presto-ai.vercel.app/"
  },
  {
    title: "OPSD Energy Load Forecasting & Anomaly Detection",
    description:
      "Developed time-series forecasting models (STL decomposition, SARIMA, LSTM) for European electricity load prediction. Implemented anomaly detection using residual z-scores and built a Streamlit dashboard for visualization.",
    tags: ["Python", "Time Series", "LSTM", "SARIMA", "Streamlit"],
    githubLink: "https://github.com/ASWD13/TimeSeries-project"
  },
  {
    title: "Employee Attrition Prediction & Loss Estimation",
    description:
      "Built an ML pipeline to predict employee attrition and simulate financial impact using regression modeling. Achieved F1 = 0.88 and AUC-ROC = 0.93 using SMOTE balancing and ensemble methods.",
    tags: ["Python", "Scikit-learn", "Machine Learning", "Data Analysis"],
    githubLink: "https://github.com/ASWD13/ML-project"
  },
  {
    title: "YouTube RAG Question Answering System",
    description:
      "A browser-based Retrieval-Augmented Generation (RAG) application that processes YouTube transcripts and enables semantic search using FAISS. Provides real-time LLM-powered answers grounded in video content.",
    tags: ["Python", "FAISS", "RAG", "LLM", "NLP"],
    githubLink: "https://github.com/ASWD13/Youtube_transcript_QA"
  },
  {
    title: "UniHub: University Social Platform",
    description:
      "A full-stack social media platform built for university students to discuss academics, share posts, and collaborate. Designed to support community engagement with authentication and content-driven features.",
    tags: ["React", "Node.js", "Full Stack", "Social Platform"],
    githubLink: "https://github.com/ASWD13/UniHub"
  }
];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
      
      {/* Page Header */}
      <div style={{ borderBottom: 'var(--border-thick)', paddingBottom: '2rem' }}>
        <h1 style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '3rem', margin: 0 }}>
          <Terminal size={48} />
          PROJECT_DIRECTORY
        </h1>
        <p style={{ fontFamily: "'Space Mono', monospace", marginTop: '1rem', maxWidth: '600px' }}>
          An archive of software engineering projects, algorithmic challenges, and applied AI systems.
        </p>
      </div>

      {/* Projects Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
        gap: '2rem'
      }}>
        {projects.map((project, index) => (
          <ProjectCard 
            key={index}
            title={project.title}
            description={project.description}
            tags={project.tags}
            githubLink={project.githubLink}
          />
        ))}
      </div>

    </div>
  );
};

export default ProjectsPage;