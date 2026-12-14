import { useEffect, useRef } from 'react';

const DARK_SECTIONS = '.hero, .stats, .cta-section, .site-footer';

/** 17TRACK global top bar (ported from tracking-react). */
export default function Topbar() {
  const barRef = useRef(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    let raf = 0;

    const apply = () => {
      const rect = bar.getBoundingClientRect();
      if (rect.height > 0) {
        document.documentElement.style.setProperty('--topbar-h', `${Math.round(rect.height)}px`);
      }
      // Sample what sits just under the bar; hide the bar for the hit test so it never hits itself.
      const x = Math.max(1, Math.min(window.innerWidth - 2, window.innerWidth * 0.5));
      const y = Math.max(1, Math.min(window.innerHeight - 2, rect.bottom + 2));
      const prevVisibility = bar.style.visibility;
      bar.style.visibility = 'hidden';
      const under = document.elementFromPoint(x, y);
      bar.style.visibility = prevVisibility || '';
      bar.classList.toggle('topbar-on-dark', Boolean(under && under.closest(DARK_SECTIONS)));
    };
    const update = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        apply();
      });
    };

    // Apply once synchronously: rAF never fires while the tab is hidden.
    apply();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <header className="topbar" ref={barRef}>
      <div className="topbar-inner">
        <div className="nav-left">
          <a className="logo" href="#home" aria-label="17TRACK">
            <img src="/assets/logo-17track.svg" alt="17TRACK" width="130" height="20" />
          </a>
          <nav className="nav-links" aria-label="Primary navigation">
            <div className="nav-group">
              <a className="nav-item active" href="#">Tracking</a>
              <a className="nav-item" href="#">17RETURNS</a>
              <a className="nav-item" href="#">API</a>
            </div>
            <div className="nav-divider" aria-hidden="true"></div>
            <div className="nav-group">
              <a className="nav-item" href="#">Carriers <img src="/assets/icon-dropdown.svg" alt="" /></a>
              <a className="nav-item" href="#">Resources <img src="/assets/icon-dropdown.svg" alt="" /></a>
              <a className="nav-item" href="#">Pricing</a>
            </div>
          </nav>
        </div>
        <div className="nav-actions">
          <a className="btn-text" href="#">Sign in <img src="/assets/icon-chevron.svg" alt="" /></a>
          <a className="btn-split primary" href="#apply">
            <span className="main"><span className="full">Sign up</span><span className="short" hidden={true}>Sign up</span></span>
            <span className="caret"><img src="/assets/icon-caret.svg" alt="" /></span>
          </a>
          <a className="btn-split shopify" href="#">
            <span className="main">
              <img src="/assets/icon-bag.svg" alt="" />
              Shopify App
            </span>
            <span className="caret"><img src="/assets/icon-caret.svg" alt="" /></span>
          </a>
          <button className="menu-toggle" type="button" aria-label="Open menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </header>
  );
}
