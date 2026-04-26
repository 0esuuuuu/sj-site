/* global React */
const { useState, useEffect } = React;

function Header({ active = 'home', onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { id: 'about', label: '회사소개' },
    { id: 'business', label: '사업분야' },
    { id: 'projects', label: '시공실적' },
    { id: 'process', label: '시공절차' },
    { id: 'inquiry', label: '온라인문의' },
  ];

  return (
    <header className={`sj-header ${scrolled ? 'sj-header--scrolled' : ''}`}>
      <div className="sj-header__inner">
        <a href="#home" className="sj-logo" onClick={(e) => { e.preventDefault(); onNavigate?.('home'); }}>
          <span className="sj-logo__kr">서진공사</span>
          <span className="sj-logo__en">SEOJIN CONSTRUCTION</span>
        </a>
        <nav className="sj-nav">
          {navItems.map((it) => (
            <a
              key={it.id}
              href={`#${it.id}`}
              className={`sj-nav__item ${active === it.id ? 'sj-nav__item--active' : ''}`}
              onClick={(e) => { e.preventDefault(); onNavigate?.(it.id); }}
            >
              {it.label}
            </a>
          ))}
        </nav>
        <button className="sj-btn sj-btn--primary sj-btn--sm" onClick={() => onNavigate?.('inquiry')}>
          무료 견적문의
        </button>
      </div>
    </header>
  );
}

window.SJ = window.SJ || {};
window.SJ.Header = Header;
