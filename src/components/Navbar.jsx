import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  const getLinkStyle = ({ isActive }) => {
    return {
      textDecoration: 'none',
      color: isActive ? 'var(--bg-primary)' : 'var(--text-primary)',
      backgroundColor: isActive ? 'var(--text-primary)' : 'transparent',
      fontWeight: '700',
      padding: '0.5rem 1rem',
      border: 'var(--border-thick)',
      textTransform: 'uppercase',
      fontFamily: "'Inter', sans-serif",
      transition: 'all 0.1s linear',
      boxShadow: isActive ? '4px 4px 0px var(--accent-teal)' : 'none',
      transform: isActive ? 'translate(-4px, -4px)' : 'translate(0, 0)'
    };
  };

  // Base style for the Resume button so it matches the NavLinks structurally
  const resumeLinkStyle = {
    textDecoration: 'none',
    color: 'var(--text-primary)',
    backgroundColor: 'transparent',
    fontWeight: '700',
    padding: '0.5rem 1rem',
    border: 'var(--border-thick)',
    textTransform: 'uppercase',
    fontFamily: "'Inter', sans-serif",
    transition: 'all 0.1s linear',
    cursor: 'pointer'
  };

  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1.5rem 2rem',
      borderBottom: 'var(--border-thick)',
      backgroundColor: 'var(--bg-primary)',
      position: 'sticky',
      top: 0,
      zIndex: 100 
    }}>
      
      <div style={{ 
        fontWeight: 900, 
        fontFamily: "'Inter', sans-serif", 
        fontSize: '1.25rem', 
        letterSpacing: '-1px' 
      }}>
        ANIRUDH <span style={{ color: 'var(--accent-teal)' }}>//</span> SYS.NAV
      </div>
      
      <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
        <NavLink to="/" style={getLinkStyle} end>
          Home
        </NavLink>
        <NavLink to="/projects" style={getLinkStyle}>
          Projects
        </NavLink>
        
        {/* Native Anchor Tag for the PDF */}
        <a 
          href="/resume.pdf" 
          target="_blank" 
          rel="noopener noreferrer"
          style={resumeLinkStyle}
          // Applying the brutalist hover effect manually since it isn't a NavLink
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--text-primary)';
            e.currentTarget.style.color = 'var(--bg-primary)';
            e.currentTarget.style.transform = 'translate(-4px, -4px)';
            e.currentTarget.style.boxShadow = '4px 4px 0px var(--accent-teal)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.color = 'var(--text-primary)';
            e.currentTarget.style.transform = 'translate(0, 0)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          Resume
        </a>
      </div>

    </nav>
  );
};

export default Navbar;