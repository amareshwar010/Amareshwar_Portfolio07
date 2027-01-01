import { profile } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>© {year} Created by {profile.name}</span>
        <span>REACT · VITE · CSS3</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}
