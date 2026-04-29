"use client";

import React, { useState } from 'react';

const NAV_ITEMS = [
  { id: 'dash', icon: '◉', label: 'Dashboard' },
  { id: 'analytics', icon: '📊', label: 'Analytics' },
  { id: 'users', icon: '👥', label: 'Users' },
  { id: 'billing', icon: '💳', label: 'Billing' },
  { id: 'integrations', icon: '🔗', label: 'Integrations' },
  { id: 'settings', icon: '⚙️', label: 'Settings' },
];

export default function AppPreview() {
  const [activeNav, setActiveNav] = useState('dash');

  return (
    <div className="preview-section">
      <div className="preview-header">
        <div>
          <div className="section-tag">Live Preview</div>
          <h2 className="section-title">Your app, <span className="gradient-text">instantly rendered</span></h2>
          <p className="section-sub">See exactly what your users will experience. Edit, tweak and iterate in real-time.</p>
        </div>
      </div>

      <div className="browser-mockup">
        <div className="browser-bar">
          <div className="browser-dots">
            <div className="dot dot-red"></div>
            <div className="dot dot-yellow"></div>
            <div className="dot dot-green"></div>
          </div>
          <div className="browser-url">https://saas-dash-x8k2.forge.app</div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 8, fontSize: 12, color: 'var(--text-muted)' }}>
            <span>💻</span><span>📱</span>
          </div>
        </div>

        <div className="app-preview">
          {/* App Sidebar */}
          <div className="app-sidebar">
            <div className="app-sidebar-header">
              <div className="app-logo">
                <div className="app-logo-icon">◈</div>
                Analytica
              </div>
            </div>
            {NAV_ITEMS.map(item => (
              <div 
                key={item.id} 
                className={`nav-item ${activeNav === item.id ? 'active' : ''}`}
                onClick={() => setActiveNav(item.id)}
              >
                <span className="nav-item-icon">{item.icon}</span> {item.label}
              </div>
            ))}
          </div>

          {/* App Main */}
          <div className="app-main">
            <div className="app-topbar">
              <div className="app-topbar-left">Good morning, Alex 👋</div>
              <div className="app-topbar-right">
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>🔔</div>
                <div className="avatar">AK</div>
              </div>
            </div>
            <div className="app-content">
              <div className="metrics-grid">
                <div className="metric-card-sm">
                  <div className="metric-label-sm">Total Revenue</div>
                  <div className="metric-value-sm">$48.2K</div>
                  <div className="metric-change up">▲ +18.4%</div>
                </div>
                <div className="metric-card-sm">
                  <div className="metric-label-sm">Active Users</div>
                  <div className="metric-value-sm">12,841</div>
                  <div className="metric-change up">▲ +6.2%</div>
                </div>
                <div className="metric-card-sm">
                  <div className="metric-label-sm">Conversion</div>
                  <div className="metric-value-sm">3.24%</div>
                  <div className="metric-change down">▼ -0.8%</div>
                </div>
                <div className="metric-card-sm">
                  <div className="metric-label-sm">Churn Rate</div>
                  <div className="metric-value-sm">1.02%</div>
                  <div className="metric-change up">▼ -0.3%</div>
                </div>
              </div>

              <div className="chart-area">
                <div className="chart-title">Revenue Overview — Last 30 Days</div>
                <div className="chart-bars">
                  <div className="bar" style={{ height: '45%' }}></div>
                  <div className="bar" style={{ height: '60%' }}></div>
                  <div className="bar" style={{ height: '52%' }}></div>
                  <div className="bar" style={{ height: '75%' }}></div>
                  <div className="bar" style={{ height: '65%' }}></div>
                  <div className="bar" style={{ height: '80%' }}></div>
                  <div className="bar highlight" style={{ height: '92%' }}></div>
                  <div className="bar" style={{ height: '70%' }}></div>
                  <div className="bar" style={{ height: '85%' }}></div>
                  <div className="bar" style={{ height: '78%' }}></div>
                  <div className="bar" style={{ height: '90%' }}></div>
                  <div className="bar" style={{ height: '88%' }}></div>
                  <div className="bar highlight" style={{ height: '100%' }}></div>
                  <div className="bar" style={{ height: '82%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
