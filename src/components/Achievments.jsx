import React from 'react';
import { Trophy } from 'lucide-react';

const Achievements = () => {
  return (
    <div className="brutal-container" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Header */}
      <h2 style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '0.5rem', 
        margin: 0 
      }}>
        <Trophy size={28} /> // ACHIEVEMENTS & EXTRACURRICULARS
      </h2>

      {/* Content */}
      <ul style={{ 
        listStyle: 'none', 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '1rem',
        fontFamily: "'Space Mono', monospace",
        fontSize: '0.9rem'
      }}>
        
        <li>
          <strong>1st Place — Shell Shock 2025</strong><br />
          <span style={{ opacity: 0.8 }}>
            University-wide cybersecurity hackathon by 5th Bridge Data Technologies
          </span>
        </li>

        <li>
          <strong>3rd Place — Tech-A-Thon (BIT Mesra)</strong><br />
          <span style={{ opacity: 0.8 }}>
            National-level hackathon among 1600+ competing teams
          </span>
        </li>

        <li>
          <strong>Web Development Member — Enigma CS Club</strong><br />
          <span style={{ opacity: 0.8 }}>
            Contributed to full-stack development of the official tech club website and a social platform for 100+ users, working within a team-based development workflow
          </span>
        </li>

        <li>
          <strong>Student Placement Coordinator — Mahindra University</strong><br />
          <span style={{ opacity: 0.8 }}>
            Managed workflows for 300+ students and coordinated 10+ recruitment drives
          </span>
        </li>

      </ul>

    </div>
  );
};

export default Achievements;