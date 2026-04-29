"use client";

import React, { useState, useEffect } from 'react';

const MODELS = [
  { id: 'gpt4o', name: 'GPT-4o', sub: 'Best quality' },
  { id: 'claude35', name: 'Claude 3.5', sub: 'Fastest' },
  { id: 'gemini', name: 'Gemini Pro', sub: 'Multimodal' },
  { id: 'llama', name: 'Llama 3', sub: 'Open source' },
];

export default function GeneratorUI() {
  const [progress, setProgress] = useState(67);
  const [activeModel, setActiveModel] = useState('gpt4o');
  const [toggles, setToggles] = useState({
    auth: true,
    stripe: true,
    email: false,
    analytics: true
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => (p < 95 ? p + 0.1 : p));
    }, 200);
    return () => clearInterval(interval);
  }, []);

  const toggleFeature = (feature: keyof typeof toggles) => {
    setToggles(prev => ({ ...prev, [feature]: !prev[feature] }));
  };

  return (
    <div className="generator-section">
      <div style={{ marginBottom: 48 }}>
        <div className="section-tag">AI Generator</div>
        <h2 className="section-title">Watch it build <span className="gradient-text">in real-time</span></h2>
        <p className="section-sub">Every component, route, and database schema — generated and explained as it's created.</p>
      </div>

      <div className="generator-grid">
        {/* Left: Pipeline */}
        <div className="glass-card">
          <div className="card-header">
            <div className="card-icon">⚡</div>
            <div>
              <div className="card-title">Generation Pipeline</div>
              <div className="card-sub">SaaS Dashboard — Next.js 14 + TypeScript</div>
            </div>
            <div style={{ marginLeft: 'auto' }}>
              <span className="status-badge live"><span className="status-badge-dot"></span>Running</span>
            </div>
          </div>

          <div className="pipeline-area">
            <div className="pipeline-prompt">
              <strong>"Build a SaaS analytics dashboard</strong> with user authentication, real-time data charts, team management, Stripe subscription billing, and a clean dark-mode interface."
            </div>

            <div className="steps">
              <div className="step done">
                <div className="step-dot">✓</div>
                <div className="step-content">
                  <div className="step-name">Prompt Analysis & Planning</div>
                  <div className="step-desc">Identified 12 features · Architecture mapped · Tech stack selected</div>
                </div>
              </div>

              <div className="step done">
                <div className="step-dot">✓</div>
                <div className="step-content">
                  <div className="step-name">Project Structure & Routing</div>
                  <div className="step-desc">42 files created · App router configured · Middleware set up</div>
                </div>
              </div>

              <div className="step active">
                <div className="step-dot">⟳</div>
                <div className="step-content">
                  <div className="step-name">UI Components Generation</div>
                  <div className="step-desc">Generating Dashboard, Charts, DataTable, Sidebar...</div>
                  <div className="step-bar"><div className="step-fill" style={{ width: `${progress}%` }}></div></div>
                </div>
              </div>

              <div className="step pending">
                <div className="step-dot">4</div>
                <div className="step-content">
                  <div className="step-name">API Routes & Business Logic</div>
                  <div className="step-desc">REST endpoints, tRPC queries, server actions</div>
                </div>
              </div>

              <div className="step pending">
                <div className="step-dot">5</div>
                <div className="step-content">
                  <div className="step-name">Database Schema & ORM</div>
                  <div className="step-desc">Prisma schema, migrations, seed data</div>
                </div>
              </div>

              <div className="step pending">
                <div className="step-dot">6</div>
                <div className="step-content">
                  <div className="step-name">Auth, Payments & Deploy</div>
                  <div className="step-desc">NextAuth · Stripe · Vercel · CDN configuration</div>
                </div>
              </div>
            </div>
          </div>

          <div className="progress-row">
            <div style={{ width: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <span className="progress-label">Overall Progress</span>
                <span className="progress-pct">{Math.floor(progress)}%</span>
              </div>
              <div className="main-progress"><div className="main-fill" style={{ width: `${progress}%` }}></div></div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>Est. 8 seconds remaining</div>
            </div>
          </div>
        </div>

        {/* Right: Settings */}
        <div className="glass-card">
          <div className="card-header">
            <div className="card-icon">⚙️</div>
            <div>
              <div className="card-title">Configuration</div>
              <div className="card-sub">Customize your stack</div>
            </div>
          </div>

          <div className="settings-panel">
            <div className="setting-group">
              <div className="setting-label">AI Model</div>
              <div className="model-grid">
                {MODELS.map(m => (
                  <div 
                    key={m.id} 
                    className={`model-card ${activeModel === m.id ? 'selected' : ''}`}
                    onClick={() => setActiveModel(m.id)}
                  >
                    <div className="model-name">{m.name}</div>
                    <div className="model-sub">{m.sub}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="divider"></div>

            <div className="setting-group">
              <div className="setting-label">Framework</div>
              <select className="setting-select" defaultValue="next">
                <option value="next">Next.js 14 (App Router)</option>
                <option value="remix">Remix</option>
                <option value="nuxt">Nuxt 3</option>
                <option value="svelte">SvelteKit</option>
              </select>
            </div>

            <div className="setting-group">
              <div className="setting-label">Database</div>
              <select className="setting-select" defaultValue="pg">
                <option value="pg">PostgreSQL + Prisma</option>
                <option value="mongo">MongoDB + Mongoose</option>
                <option value="planetscale">PlanetScale</option>
                <option value="supabase">Supabase</option>
              </select>
            </div>

            <div className="setting-group">
              <div className="setting-label">Deployment</div>
              <select className="setting-select" defaultValue="vercel">
                <option value="vercel">Vercel</option>
                <option value="aws">AWS</option>
                <option value="railway">Railway</option>
                <option value="fly">Fly.io</option>
              </select>
            </div>

            <div className="divider"></div>

            <div className="setting-group">
              <div className="setting-label">Features</div>

              <div className="toggle-row">
                <div className="toggle-info">
                  <div className="toggle-icon">🔐</div>
                  <span className="toggle-text">Authentication</span>
                </div>
                <button className={`toggle ${toggles.auth ? 'on' : ''}`} onClick={() => toggleFeature('auth')}></button>
              </div>

              <div className="toggle-row">
                <div className="toggle-info">
                  <div className="toggle-icon">💳</div>
                  <span className="toggle-text">Stripe Payments</span>
                </div>
                <button className={`toggle ${toggles.stripe ? 'on' : ''}`} onClick={() => toggleFeature('stripe')}></button>
              </div>

              <div className="toggle-row">
                <div className="toggle-info">
                  <div className="toggle-icon">📧</div>
                  <span className="toggle-text">Email (Resend)</span>
                </div>
                <button className={`toggle ${toggles.email ? 'on' : ''}`} onClick={() => toggleFeature('email')}></button>
              </div>

              <div className="toggle-row">
                <div className="toggle-info">
                  <div className="toggle-icon">📊</div>
                  <span className="toggle-text">Analytics</span>
                </div>
                <button className={`toggle ${toggles.analytics ? 'on' : ''}`} onClick={() => toggleFeature('analytics')}></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
