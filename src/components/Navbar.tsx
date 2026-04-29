import React from 'react';

export default function Navbar() {
  return (
    <nav>
      <div className="nav-logo">
        <div className="logo-icon">⬡</div>
        FORGE
      </div>
      <ul className="nav-links">
        <li><a href="#">Products</a></li>
        <li><a href="#">Templates</a></li>
        <li><a href="#">Pricing</a></li>
        <li><a href="#">Docs</a></li>
        <li><a href="#">Enterprise</a></li>
      </ul>
      <div className="nav-right">
        <button className="btn-ghost">Sign In</button>
        <button className="btn-primary">Start Building <span>→</span></button>
      </div>
    </nav>
  );
}
