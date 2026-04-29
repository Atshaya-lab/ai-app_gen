import React from 'react';

export default function DeploySection() {
  return (
    <div className="deploy-section">
      <div className="section-tag">Deployment</div>
      <h2 className="section-title">From prompt to <span className="gradient-text">production</span></h2>
      <p className="section-sub">Zero-config deployment with global edge network, automatic scaling and real-time analytics.</p>

      <div className="deploy-grid" style={{ marginTop: 48 }}>
        <div className="env-card">
          <div className="env-header">
            <div>
              <div className="env-name">Production Environment</div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>saas-dash.vercel.app</div>
            </div>
            <span className="status-badge live"><span className="status-badge-dot"></span>Live</span>
          </div>
          <div className="env-url">
            https://saas-dash-x8k2.forge.app
            <span style={{ cursor: 'pointer', color: 'var(--text-muted)' }}>⧉</span>
          </div>

          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12, fontWeight: 600, letterSpacing: '0.5px' }}>DEPLOY PIPELINE</div>
            <div className="pipeline-steps">
              <div className="pipe-step">
                <div className="pipe-icon done">✓</div>
                <div className="pipe-label">Push</div>
              </div>
              <div className="pipe-connector done" style={{ flex: 1, height: 2, marginTop: 15, alignSelf: 'flex-start' }}></div>
              <div className="pipe-step">
                <div className="pipe-icon done">✓</div>
                <div className="pipe-label">Build</div>
              </div>
              <div className="pipe-connector done" style={{ flex: 1, height: 2, marginTop: 15, alignSelf: 'flex-start' }}></div>
              <div className="pipe-step">
                <div className="pipe-icon done">✓</div>
                <div className="pipe-label">Test</div>
              </div>
              <div className="pipe-connector done" style={{ flex: 1, height: 2, marginTop: 15, alignSelf: 'flex-start' }}></div>
              <div className="pipe-step">
                <div className="pipe-icon active">⟳</div>
                <div className="pipe-label">Edge</div>
              </div>
              <div className="pipe-connector" style={{ flex: 1, height: 2, marginTop: 15, alignSelf: 'flex-start', background: 'var(--border)' }}></div>
              <div className="pipe-step">
                <div className="pipe-icon" style={{ background: 'rgba(255,255,255,0.04)', border: '1.5px solid var(--border)' }}>◯</div>
                <div className="pipe-label">Live</div>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginTop: 16 }}>
            <div style={{ textAlign: 'center', padding: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', borderRadius: 10 }}>
              <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: '-0.5px' }}>48s</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>Build Time</div>
            </div>
            <div style={{ textAlign: 'center', padding: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', borderRadius: 10 }}>
              <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: '-0.5px' }}>42</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>Edge Nodes</div>
            </div>
            <div style={{ textAlign: 'center', padding: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', borderRadius: 10 }}>
              <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: '-0.5px' }}>0.8s</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>TTFB</div>
            </div>
          </div>
        </div>

        <div className="metrics-full">
          <div className="metric-big">
            <div className="metric-big-label">📈 Daily Visitors</div>
            <div className="metric-big-val" style={{ background: 'linear-gradient(135deg,#c084fc,#818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>24.8K</div>
            <div className="metric-big-change up">▲ +12.4% vs last week</div>
            <div className="mini-bars">
              <div className="mini-bar" style={{ height: '50%' }}></div>
              <div className="mini-bar" style={{ height: '65%' }}></div>
              <div className="mini-bar" style={{ height: '55%' }}></div>
              <div className="mini-bar high" style={{ height: '80%' }}></div>
              <div className="mini-bar" style={{ height: '70%' }}></div>
              <div className="mini-bar high" style={{ height: '90%' }}></div>
              <div className="mini-bar high" style={{ height: '100%' }}></div>
            </div>
          </div>

          <div className="metric-big">
            <div className="metric-big-label">⚡ Avg Load Time</div>
            <div className="metric-big-val" style={{ background: 'linear-gradient(135deg,#34d399,#22d3ee)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>0.8s</div>
            <div className="metric-big-change up" style={{ color: 'var(--success)' }}>▼ -0.3s improved</div>
            <div className="mini-bars">
              <div className="mini-bar" style={{ height: '80%', background: 'rgba(52,211,153,0.3)' }}></div>
              <div className="mini-bar" style={{ height: '60%', background: 'rgba(52,211,153,0.3)' }}></div>
              <div className="mini-bar" style={{ height: '70%', background: 'rgba(52,211,153,0.3)' }}></div>
              <div className="mini-bar" style={{ height: '50%', background: 'rgba(52,211,153,0.5)' }}></div>
              <div className="mini-bar" style={{ height: '40%', background: 'rgba(52,211,153,0.5)' }}></div>
              <div className="mini-bar" style={{ height: '30%', background: 'rgba(52,211,153,0.7)' }}></div>
              <div className="mini-bar" style={{ height: '25%', background: 'rgba(52,211,153,0.9)' }}></div>
            </div>
          </div>

          <div className="metric-big">
            <div className="metric-big-label">💰 MRR</div>
            <div className="metric-big-val" style={{ background: 'linear-gradient(135deg,#fb923c,#f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>$48.2K</div>
            <div className="metric-big-change up">▲ +18.4% growth</div>
            <div className="mini-bars">
              <div className="mini-bar" style={{ height: '40%', background: 'rgba(251,146,60,0.3)' }}></div>
              <div className="mini-bar" style={{ height: '50%', background: 'rgba(251,146,60,0.3)' }}></div>
              <div className="mini-bar" style={{ height: '60%', background: 'rgba(251,146,60,0.4)' }}></div>
              <div className="mini-bar" style={{ height: '70%', background: 'rgba(251,146,60,0.5)' }}></div>
              <div className="mini-bar" style={{ height: '80%', background: 'rgba(251,146,60,0.6)' }}></div>
              <div className="mini-bar" style={{ height: '90%', background: 'rgba(251,146,60,0.7)' }}></div>
              <div className="mini-bar" style={{ height: '100%', background: 'rgba(251,146,60,0.9)' }}></div>
            </div>
          </div>

          <div className="metric-big">
            <div className="metric-big-label">🎯 Error Rate</div>
            <div className="metric-big-val" style={{ background: 'linear-gradient(135deg,#34d399,#22d3ee)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>0.02%</div>
            <div className="metric-big-change up" style={{ color: 'var(--success)' }}>↓ Near zero errors</div>
            <div className="mini-bars">
              <div className="mini-bar" style={{ height: '15%', background: 'rgba(52,211,153,0.4)' }}></div>
              <div className="mini-bar" style={{ height: '10%', background: 'rgba(52,211,153,0.4)' }}></div>
              <div className="mini-bar" style={{ height: '20%', background: 'rgba(52,211,153,0.4)' }}></div>
              <div className="mini-bar" style={{ height: '8%', background: 'rgba(52,211,153,0.4)' }}></div>
              <div className="mini-bar" style={{ height: '12%', background: 'rgba(52,211,153,0.4)' }}></div>
              <div className="mini-bar" style={{ height: '5%', background: 'rgba(52,211,153,0.6)' }}></div>
              <div className="mini-bar" style={{ height: '3%', background: 'rgba(52,211,153,0.8)' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
