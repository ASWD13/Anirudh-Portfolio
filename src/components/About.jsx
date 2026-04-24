import React from 'react';
import { Mail, Phone, Terminal, User, Award } from 'lucide-react';
import Skills from './Skills';
import Achievements from './Achievments';

const About = () => {
  return (
    <section id="about" style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '2rem',
      padding: '4rem 0',
      borderBottom: 'var(--border-thick)'
    }}>
      
      {/* Column 1 */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

        {/* About + Certifications */}
        <div className="brutal-container" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0 }}>
            <User size={28} /> // ABOUT_ME
          </h2>
          
          <p>
            I approach learning through building, applying theoretical concepts directly to scalable full-stack applications and real-world AI pipelines. Currently, I am a junior specializing in Generative AI, NLP, and frontend development.
          </p>

          <h3 style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.5rem', 
            fontSize: '1.2rem', 
            color: 'var(--accent-teal)', 
            margin: 0 
          }}>
            <Award size={20} /> // CERTIFICATIONS & SIMULATIONS
          </h3>
          
          <ul style={{ 
            listStyle: 'none', 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '0.75rem',
            fontFamily: "'Space Mono', monospace",
            fontSize: '0.9rem'
          }}>
            <li>
              <strong>Udemy:</strong> Generative AI with LangChain & Hugging Face <span style={{ color: 'var(--accent-teal)' }}>(Pursuing)</span>
            </li>
            <li>
              <strong>Forage:</strong> JPMorgan Chase Software Engineering Job Simulation
            </li>
            <li>
              <strong>Forage:</strong> Deloitte Australia Data Analytics Job Simulation
            </li>
            <li>
              <strong>Forage:</strong> Electronic Arts Product Management Job Simulation
            </li>
          </ul>
        </div>

        {/* ✅ Achievements as separate block */}
        <Achievements />

      </div>

      {/* Column 2 */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        
        <div className="brutal-container">
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0, marginBottom: '1.5rem' }}>
            <Terminal size={28} /> // SYS_DETAILS
          </h2>
          
          <ul style={{ 
            listStyle: 'none', 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '1rem',
            fontFamily: "'Space Mono', monospace" 
          }}>
            <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <strong>Name:</strong> Anirudh Ram Amancharla
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Phone size={18} /> 
              <span>+91-9949060833</span>
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Mail size={18} /> 
              <span>anirudhram235@gmail.com</span>
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--accent-teal)' }}>
              <Mail size={18} /> 
              <span>se23ucse017@mahindrauniversity.edu.in</span>
            </li>
          </ul>
        </div>

        <Skills />

      </div>
    </section>
  );
};

export default About;