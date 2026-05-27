import React, { useEffect, useState, useRef } from 'react';
import anime from 'animejs';
import { GitBranch, Star } from 'lucide-react';

const OtherRepos = () => {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const gridRef = useRef(null);

  useEffect(() => {
    fetch('https://api.github.com/users/lhuciverjobs-ui/repos?sort=updated&per_page=12')
      .then((res) => res.json())
      .then((data) => {
        // Filter out lhuciverjobs-ui since it's already highlighted
        const filtered = Array.isArray(data) ? data.filter(r => r.name !== 'lhuciverjobs-ui') : [];
        setRepos(filtered);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch repos", err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (!loading && repos.length > 0 && gridRef.current) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              anime({
                targets: gridRef.current.querySelectorAll('.repo-card'),
                translateY: [50, 0],
                opacity: [0, 1],
                duration: 850,
                delay: anime.stagger(80),
                easing: 'easeOutExpo',
              });
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.05, rootMargin: '0px 0px -50px 0px' }
      );

      observer.observe(gridRef.current);

      return () => {
        if (gridRef.current) {
          observer.unobserve(gridRef.current);
        }
      };
    }
  }, [loading, repos]);

  if (loading) return <div style={{ marginTop: 40, color: '#9ca3af' }}>Loading more repositories...</div>;
  if (repos.length === 0) return null;

  return (
    <div style={{ marginTop: '40px', width: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: 600, margin: 0 }}>Other Repositories</h2>
        <a 
          href="https://github.com/lhuciverjobs-ui" 
          target="_blank" 
          rel="noopener noreferrer" 
          style={{ 
            color: 'var(--text-secondary)', 
            fontSize: '15px', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '8px',
            textDecoration: 'underline'
          }}
        >
          View all on GitHub <Star size={16} style={{ fill: 'currentColor' }} />
        </a>
      </div>
      <div 
        ref={gridRef}
        className="repos-grid"
      >
        {repos.map(repo => (
          <a 
            key={repo.id} 
            href={repo.html_url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="bento-card repo-card"
            style={{ opacity: 0 }} // Start invisible for animation
          >
            <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#fff', marginBottom: '8px' }}>
              {repo.name}
            </h3>
            <p style={{ fontSize: '14px', color: '#9ca3af', marginBottom: '16px', flex: 1, lineHeight: 1.5 }}>
              {repo.description || 'No description provided.'}
            </p>
            <div style={{ display: 'flex', gap: '16px', color: '#9ca3af', fontSize: '14px', marginTop: 'auto' }}>
              {repo.language && (
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#4FC08D' }}></span>
                  {repo.language}
                </span>
              )}
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Star size={14} /> {repo.stargazers_count}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <GitBranch size={14} /> {repo.forks_count}
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default OtherRepos;
