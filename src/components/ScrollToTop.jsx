import { ArrowUp } from 'lucide-react';

export default function ScrollToTop({ visible }) {
  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      className={`scroll-top-btn ${visible ? 'visible' : ''}`}
      onClick={handleClick}
      aria-label="Scroll to top"
    >
      <ArrowUp size={18} />
    </button>
  );
}
