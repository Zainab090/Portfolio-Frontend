import { useEffect, useState } from 'react';
import './PageLoader.css';

export default function PageLoader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 700);
    const removeTimer = setTimeout(() => setVisible(false), 1100);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={`page-loader ${fading ? 'page-loader--fade' : ''}`} aria-hidden="true">
      <div className="page-loader__mark" />
    </div>
  );
}
