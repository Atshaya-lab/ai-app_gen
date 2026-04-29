import React from 'react';

export default function Footer() {
  return (
    <footer>
      <div className="footer-grid">
        <div className="footer-brand">
          <div className="nav-logo" style={{ marginBottom: 0 }}>
            <div className="logo-icon">⬡</div>
            FORGE
          </div>
          <p>The most powerful AI app generator. Build production-ready applications in seconds, not months.</p>
        </div>
        <div>
          <div className="footer-col-title">Product</div>
          <ul className="footer-links">
            <li><a href="#">Generator</a></li>
            <li><a href="#">Templates</a></li>
            <li><a href="#">AI Assistant</a></li>
            <li><a href="#">Deployment</a></li>
            <li><a href="#">Changelog</a></li>
          </ul>
        </div>
        <div>
          <div className="footer-col-title">Resources</div>
          <ul className="footer-links">
            <li><a href="#">Documentation</a></li>
            <li><a href="#">API Reference</a></li>
            <li><a href="#">Community</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Status</a></li>
          </ul>
        </div>
        <div>
          <div className="footer-col-title">Company</div>
          <ul className="footer-links">
            <li><a href="#">About</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Privacy</a></li>
            <li><a href="#">Terms</a></li>
            <li><a href="#">Security</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div>© 2025 Forge Technologies Inc. All rights reserved.</div>
        <div style={{ display: 'flex', gap: 20 }}>
          <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Twitter</a>
          <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>GitHub</a>
          <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Discord</a>
          <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
