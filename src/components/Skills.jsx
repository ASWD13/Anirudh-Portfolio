import React from 'react';
import { Code } from 'lucide-react';

const Skills = () => {
  // Grouped skills directly reflecting your resume's structure
  const skillCategories = [
    {
      title: "LANGUAGES",
      skills: ["Python", "JavaScript (ES6+)", "Java", "SQL", "C"]
    },
    {
      title: "WEB, DB & CLOUD",
      skills: ["React.js", "Next.js", "Node.js", "FastAPI", "Tailwind CSS", "PostgreSQL", "Supabase", "Vercel"]
    },
    {
      title: "AI & DATA",
      skills: ["LangChain", "Hugging Face Transformers", "Scikit-learn", "NumPy", "Pandas", "Streamlit"]
    },
    {
      title: "TOOLS & ARCHITECTURE",
      skills: ["Git/GitHub", "REST APIs", "Power BI"]
    }
  ];

  return (
    <div>
      <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', margin: 0 }}>
        <Code size={28} /> // CORE_SKILLS
      </h2>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1rem' }}>
        {skillCategories.map((category, catIndex) => (
          <div key={catIndex}>
            <h3 style={{ 
              fontSize: '0.9rem', 
              color: 'var(--accent-teal)', 
              marginBottom: '0.75rem',
              fontFamily: "'Space Mono', monospace"
            }}>
              &gt; {category.title}
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {category.skills.map((skill, index) => (
                <span key={index} style={{
                  padding: '0.5rem 1rem',
                  border: 'var(--border-thin)',
                  backgroundColor: 'var(--bg-primary)',
                  fontFamily: "'Space Mono', monospace",
                  fontSize: '0.85rem',
                  fontWeight: 'bold',
                  boxShadow: '4px 4px 0px #000',
                  transition: 'transform 0.1s linear',
                  cursor: 'default'
                }}
                onMouseEnter={(e) => {
                   e.currentTarget.style.transform = 'translate(-2px, -2px)';
                   e.currentTarget.style.backgroundColor = 'var(--text-primary)';
                   e.currentTarget.style.color = 'var(--bg-primary)';
                }}
                onMouseLeave={(e) => {
                   e.currentTarget.style.transform = 'translate(0, 0)';
                   e.currentTarget.style.backgroundColor = 'var(--bg-primary)';
                   e.currentTarget.style.color = 'var(--text-primary)';
                }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;