import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import profile from '../assets/profile.jpg'; 

const Hero = () => {
  const { scrollY } = useScroll();
  const yText = useTransform(scrollY, [0, 500], [0, 80]);
  const yImage = useTransform(scrollY, [0, 500], [0, -80]);

  const [imgError, setImgError] = useState(false); 

  return (
    <section style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '4rem',
      padding: '4rem 0',
      minHeight: '70vh',
      alignItems: 'center',
      borderBottom: 'var(--border-thick)'
    }}>
      
      <motion.div style={{ y: yText, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        
        <div style={{
          display: 'inline-block',
          alignSelf: 'flex-start',
          padding: '0.5rem 1rem',
          backgroundColor: 'var(--text-primary)',
          color: 'var(--bg-primary)',
          fontFamily: "'Space Mono', monospace",
          fontWeight: 'bold',
          fontSize: '0.85rem',
          textTransform: 'uppercase',
          border: 'var(--border-thick)'
        }}>
          Status: Seeking Summer Internships
        </div>

        <h1 style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', lineHeight: '1', margin: 0 }}>
          ANIRUDH <br />
          RAM.
        </h1>
        
        {/* UPDATED DESCRIPTION BASED ON RESUME */}
        <p style={{
          fontSize: '1.25rem',
          fontFamily: "'Space Mono', monospace",
          maxWidth: '450px'
        }}>
          Computer Science B.Tech student (expected Aug 2027) with hands-on experience in scalable full-stack applications and AI pipelines.
        </p>

        <a href="#about" className="brutal-btn" style={{ alignSelf: 'flex-start', marginTop: '1rem' }}>
          Initialize Sequence ↓
        </a>
        
      </motion.div>

      <motion.div style={{ y: yImage, display: 'flex', justifyContent: 'center' }}>
        <div style={{
          width: '100%',
          maxWidth: '400px',
          aspectRatio: '1/1',
          backgroundColor: 'var(--text-primary)',
          border: 'var(--border-thick)',
          boxShadow: '16px 16px 0px var(--accent-teal)'
        }}>
          {!imgError ? (
            <img
              src={profile}
              alt="profile"
              onError={() => setImgError(true)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'grayscale(100%) contrast(120%)'
              }}
            />
          ) : (
            <div style={{
              color: 'white',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              [IMAGE_NOT_FOUND]
            </div>
          )}
        </div>
      </motion.div>

    </section>
  );
};

export default Hero;