import React from 'react';
import { GitBranch, ArrowUpRight } from 'lucide-react';

const ProjectCard = ({ title, description, tags, githubLink }) => {
  return (
    <div className="brutal-container" style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      gap: '1.5rem',
      transition: 'all 0.1s linear',
      // The brutalist hover state: shifts the box and drops a sharp shadow
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translate(-8px, -8px)';
      e.currentTarget.style.boxShadow = '12px 12px 0px var(--accent-teal)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translate(0, 0)';
      e.currentTarget.style.boxShadow = 'none';
    }}
    >
      <div>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{title}</h2>
        <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.95rem' }}>
          {description}
        </p>
      </div>

      {/* Tech Stack Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: 'auto' }}>
        {tags.map((tag, index) => (
          <span key={index} style={{
            fontSize: '0.75rem',
            padding: '0.25rem 0.5rem',
            border: 'var(--border-thin)',
            backgroundColor: 'var(--text-primary)',
            color: 'var(--bg-primary)',
            fontFamily: "'Space Mono', monospace",
            fontWeight: 'bold',
            textTransform: 'uppercase'
          }}>
            {tag}
          </span>
        ))}
      </div>

      {/* GitHub Repository Link */}
      <a 
        href={githubLink} 
        target="_blank" 
        rel="noopener noreferrer"
        className="brutal-btn"
        style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          gap: '0.5rem',
          marginTop: '1rem',
          width: '100%'
        }}
      >
        <GitBranch size={18} />
        View Source
        <ArrowUpRight size={18} />
      </a>
    </div>
  );
};

export default ProjectCard;