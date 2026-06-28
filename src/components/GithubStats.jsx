import { useEffect, useState } from 'react';
import { profile } from '../data/content';
import { useReveal } from '../hooks/useReveal';
import './GithubStats.css';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function GithubStats() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState(false);
  const revealRef = useReveal();

  useEffect(() => {
    let cancelled = false;

    fetch(`${API_BASE}/api/github-stats?username=${profile.githubUsername}`)
      .then((res) => {
        if (!res.ok) throw new Error('Request failed');
        return res.json();
      })
      .then((json) => {
        if (!cancelled && json.success) setStats(json.data);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Render nothing visible if the API call fails - this is a nice-to-have
  // enhancement, not core content, so a silent fallback is the right call.
  if (error) return null;

  return (
    <div className="github-stats glass-panel reveal" ref={revealRef}>
      <div className="github-stats__header">
        <span className="github-stats__dot" />
        <span className="github-stats__label">Live from GitHub</span>
      </div>

      {!stats ? (
        <div className="github-stats__loading">
          <span className="github-stats__spinner" />
          Fetching latest stats...
        </div>
      ) : (
        <div className="github-stats__grid">
          <div className="github-stats__item">
            <span className="github-stats__value">{stats.publicRepos}</span>
            <span className="github-stats__key">Public repos</span>
          </div>
          <div className="github-stats__item">
            <span className="github-stats__value">{stats.followers}</span>
            <span className="github-stats__key">Followers</span>
          </div>
          <div className="github-stats__item">
            <span className="github-stats__value">{stats.totalStars}</span>
            <span className="github-stats__key">Total stars</span>
          </div>
          <a
            href={stats.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="github-stats__link"
          >
            View profile →
          </a>
        </div>
      )}
    </div>
  );
}
