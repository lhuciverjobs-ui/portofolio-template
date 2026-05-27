import React, { useEffect, useRef } from 'react';
import anime from 'animejs';
import ProjectCard from './ProjectCard';
import ProjectSpotlight from './ProjectSpotlight';
import { Sparkles, Database, Server, Zap, LayoutDashboard } from 'lucide-react';

const BentoGrid = () => {
  const gridRef = useRef(null);

  useEffect(() => {
    anime({
      targets: gridRef.current.querySelectorAll('.bento-card'),
      translateY: [50, 0],
      opacity: [0, 1],
      duration: 800,
      delay: anime.stagger(100),
      easing: 'easeOutExpo',
    });
  }, []);

  return (
    <div className="bento-grid" ref={gridRef}>
      {/* Top Left: E-commerce Admin (Tall left column) */}
      <ProjectCard
        className="col-span-1 row-span-2"
        title="E-commerce Admin Dashboard UI."
        description="Features real-time sales tracking, inventory management, and user analytics. Built with Vue.js, Vuex, and Tailwind CSS."
        techIcons={[
          { component: <LayoutDashboard size={24} color="#4FC08D" /> },
          { component: <Zap size={24} color="#38B2AC" /> }
        ]}
        image="./ecommerce.png"
      />

      {/* Top Right: Project Spotlight (Wide top right card) */}
      <ProjectSpotlight className="col-span-3 row-span-1" />

      {/* Bottom Middle Left: Data Viz Dashboard */}
      <ProjectCard
        className="col-span-1 row-span-1"
        title="Data Visualization Dashboard."
        description="Tracks climate data with interactive inventory management, and user analytics. Built with D3.js, Python, AWS."
        techIcons={[
          { component: <Database size={24} color="#F9A03C" /> },
          { component: <Server size={24} color="#3776AB" /> }
        ]}
        image="./dataviz.png"
      />

      {/* Bottom Middle: Backend API */}
      <ProjectCard
        className="col-span-1 row-span-1"
        title="Backend API for Real-time Chat."
        description="Implemented Node.js with WebSockets. Integrated with MongoDB."
        techIcons={[
          { component: <Server size={24} color="#68A063" /> },
          { component: <Database size={24} color="#4DB33D" /> }
        ]}
      />

      {/* Bottom Right Corner: Skills & Databases */}
      <div className="bento-card skills-card col-span-1 row-span-1">
        <h3 className="project-title" style={{ marginBottom: '6px' }}>Skills & Databases.</h3>
        <p className="project-desc" style={{ marginBottom: '10px', fontSize: '13px' }}>
          Stack used to build secure, high-performance applications.
        </p>
        <div className="skills-grid-container">
          <div className="skills-column">
            <h4 className="skills-column-title">LANGUAGES</h4>
            <div className="skills-list">
              <div className="skill-item" title="JavaScript">
                <div className="skill-icon-wrap" style={{ backgroundColor: '#F7DF1E', color: '#000', fontWeight: 'bold', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', width: 18, height: 18, fontSize: '9px', fontFamily: 'sans-serif' }}>JS</div>
                <span>JavaScript</span>
              </div>
              <div className="skill-item" title="Python">
                <svg viewBox="0 0 24 24" width="18" height="18">
                  <path d="M12 0C5.4 0 5 4.6 5 6.2v1.9h7.1v1H2.4C.8 9.1 0 10 0 12.3v3.5C0 18.1 1.2 19 3 19h2.3v-2.7c0-2 1.6-3.7 3.6-3.7h6.1c1.5 0 2.8-1.2 2.8-2.7V4.5C17.8 1.4 15.6 0 12 0zM8.5 3.3a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2z" fill="#3776AB"/>
                  <path d="M12 24c6.6 0 7-4.6 7-6.2v-1.9h-7.1v-1h9.7c1.6 0 2.4-.9 2.4-3.2v-3.5c0-2.3-1.2-3.2-3-3.2h-2.3v2.7c0 2-1.6 3.7-3.6 3.7H9.1c-1.5 0-2.8 1.2-2.8 2.7v5.4c0 3.1 2.2 4.5 5.8 4.5zM15.5 20.7a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2z" fill="#FFE052"/>
                </svg>
                <span>Python</span>
              </div>
              <div className="skill-item" title="HTML5">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="#E34F26">
                  <path d="M1.5 0h21l-1.9 21.2L12 24 3.4 21.2zm10.5 4v3.3h4.7l-.4 5.3-4.3 1.2v3.4l7.1-2 .9-11.2zM12 7.3H7.3l.3 3.3H12V7.3zm0 5.4H9.3l-.2-2.5h2.9V7.3h-6.2l.7 8.3L12 17z"/>
                </svg>
                <span>HTML5</span>
              </div>
              <div className="skill-item" title="CSS3">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="#1572B6">
                  <path d="M1.5 0h21l-1.9 21.2L12 24 3.4 21.2zm10.5 4v3.3h4.7l-.5 5.3-4.2 1.2v3.4l7.1-2 .9-11.2zM12 7.3H7.3l.3 3.3H12V7.3zm0 5.4H9.3l-.2-2.5h2.9V7.3h-6.2l.7 8.3L12 17z"/>
                </svg>
                <span>CSS3</span>
              </div>
              <div className="skill-item" title="Lua">
                <svg viewBox="0 0 24 24" width="18" height="18">
                  <circle cx="11" cy="13" r="7" fill="none" stroke="#0057b7" stroke-width="1.8"/>
                  <circle cx="11" cy="13" r="3.5" fill="#0057b7"/>
                  <circle cx="18" cy="6" r="2" fill="#94a3b8"/>
                  <path d="M11 6a7 7 0 0 1 7 7" fill="none" stroke="#94a3b8" stroke-dasharray="2 2" stroke-width="1.2" />
                </svg>
                <span>Lua</span>
              </div>
            </div>
          </div>
          <div className="skills-column">
            <h4 className="skills-column-title">DATABASES</h4>
            <div className="skills-list">
              <div className="skill-item" title="Firebase">
                <svg viewBox="0 0 24 24" width="18" height="18">
                  <path d="M18.89 12.77c-.8-5.33-4.89-7.33-6.22-10.66-.45-.67-1.33-.67-1.78 0-1.33 3.33-5.42 5.33-6.22 10.66C3.78 17.21 7.42 21 12 21s8.22-3.79 6.89-8.23z" fill="#FFCA28"/>
                  <path d="M14.67 15.67C13.78 12.44 11 11 11 11s-2.78 1.44-3.67 4.67C6.67 18 9 20 12 20s5.33-2 2.67-4.33z" fill="#FF7043"/>
                </svg>
                <span>Firebase</span>
              </div>
              <div className="skill-item" title="Supabase">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="#3ECF8E">
                  <path d="M21 9.87h-9.92V3a1 1 0 0 0-1.74-.7l-7 7.7a1 1 0 0 0 .74 1.67h9.92V19a1 1 0 0 0 1.74.7l7-7.7A1 1 0 0 0 21 9.87z"/>
                </svg>
                <span>Supabase</span>
              </div>
              <div className="skill-item" title="PostgreSQL">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="#336791">
                  <path d="M12 2a10 10 0 0 0-10 10c0 4.14 2.52 7.7 6.13 9.24a3 3 0 0 1-.13-1c0-1.66 1.34-3 3-3h1.5v-1.5c0-1.66 1.34-3 3-3H17c2 0 3-1 3-3V6c0-2.2-1.8-4-4-4h-4z"/>
                  <circle cx="9" cy="8" r="1" fill="#ffffff" />
                </svg>
                <span>Postgres</span>
              </div>
              <div className="skill-item" title="SQLite">
                <div className="skill-icon-wrap" style={{ backgroundColor: '#003B57', color: '#00f5a0', fontWeight: 'bold', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', width: 18, height: 18, fontSize: '7.5px', fontFamily: 'sans-serif' }}>SQL</div>
                <span>SQLite</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BentoGrid;
