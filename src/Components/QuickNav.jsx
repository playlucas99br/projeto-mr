import { useState, useEffect } from 'react';
import './QuickNav.css';

function QuickNav({ currentGroups = [] }) {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="quick-nav">
      <div className="nav-buttons">
        <button onClick={() => scrollToSection('mr-templates')} className="nav-btn">
          MR Templates
        </button>
        {currentGroups.map(group => (
          <button key={group} onClick={() => scrollToSection('test-templates')} className="nav-btn">
            {group}
          </button>
        ))}
      </div>
      
      {showBackToTop && (
        <button onClick={scrollToTop} className="back-to-top">
          ⬆️
        </button>
      )}
    </div>
  );
}

export default QuickNav;