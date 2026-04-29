import React from 'react';

export default function Features() {
  return (
    <div className="section">
      <div style={{ textAlign: 'center', marginBottom: 60 }}>
        <div className="section-tag" style={{ justifyContent: 'center' }}>Why Forge</div>
        <h2 className="section-title">Everything you need to<br/><span className="gradient-text">ship faster</span></h2>
        <p className="section-sub" style={{ margin: '0 auto' }}>Not just a code generator — a complete development platform that handles your entire stack.</p>
      </div>

      <div className="features-grid">
        <div className="feature-card">
          <div className="feature-icon" style={{ background: 'rgba(124,58,237,0.12)', border: '1px solid rgba(124,58,237,0.2)' }}>⚡</div>
          <div className="feature-title">Instant Generation</div>
          <div className="feature-desc">Full-stack apps generated in under 30 seconds. From prompt to production-ready code with all dependencies configured.</div>
        </div>
        <div className="feature-card">
          <div className="feature-icon" style={{ background: 'rgba(79,142,247,0.12)', border: '1px solid rgba(79,142,247,0.2)' }}>🤖</div>
          <div className="feature-title">Multi-Model AI</div>
          <div className="feature-desc">Switch between GPT-4o, Claude 3.5, Gemini Pro and Llama 3. Each model optimized for different use cases.</div>
        </div>
        <div className="feature-card">
          <div className="feature-icon" style={{ background: 'rgba(34,211,238,0.12)', border: '1px solid rgba(34,211,238,0.2)' }}>🔄</div>
          <div className="feature-title">Live Iteration</div>
          <div className="feature-desc">Chat with AI to refine your app. Every change previewed instantly. Full version history with one-click rollback.</div>
        </div>
        <div className="feature-card">
          <div className="feature-icon" style={{ background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.2)' }}>🚀</div>
          <div className="feature-title">One-Click Deploy</div>
          <div className="feature-desc">Deploy to Vercel, AWS, Railway or Fly.io with a single click. Custom domains, SSL and CDN included automatically.</div>
        </div>
        <div className="feature-card">
          <div className="feature-icon" style={{ background: 'rgba(236,72,153,0.12)', border: '1px solid rgba(236,72,153,0.2)' }}>🔐</div>
          <div className="feature-title">Auth & Payments</div>
          <div className="feature-desc">NextAuth, Clerk or Auth0 pre-configured. Stripe billing with subscription management built right in.</div>
        </div>
        <div className="feature-card">
          <div className="feature-icon" style={{ background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.2)' }}>📦</div>
          <div className="feature-title">You Own the Code</div>
          <div className="feature-desc">Export clean, well-documented code anytime. No lock-in, no proprietary formats. Pure TypeScript you can build on.</div>
        </div>
      </div>
    </div>
  );
}
