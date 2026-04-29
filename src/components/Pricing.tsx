import React from 'react';

export default function Pricing() {
  return (
    <div className="pricing-section">
      <div className="section-tag" style={{ justifyContent: 'center' }}>Pricing</div>
      <h2 className="section-title">Simple, <span className="gradient-text">transparent pricing</span></h2>
      <p className="section-sub" style={{ margin: '0 auto 60px' }}>Start free, scale as you grow. No hidden fees, no surprises.</p>

      <div className="pricing-grid">
        <div className="pricing-card">
          <div className="plan-name">Starter</div>
          <div className="plan-price">$0</div>
          <div className="plan-period">Free forever</div>
          <ul className="plan-features">
            <li className="plan-feature"><span className="plan-feature-icon">✓</span> 5 app generations/month</li>
            <li className="plan-feature"><span className="plan-feature-icon">✓</span> GPT-3.5 Turbo</li>
            <li className="plan-feature"><span className="plan-feature-icon">✓</span> Basic templates</li>
            <li className="plan-feature"><span className="plan-feature-icon">✓</span> forge.app subdomain</li>
            <li className="plan-feature" style={{ color: 'var(--text-muted)' }}><span style={{ color: 'var(--text-muted)' }}>✕</span> Custom domains</li>
            <li className="plan-feature" style={{ color: 'var(--text-muted)' }}><span style={{ color: 'var(--text-muted)' }}>✕</span> Team collaboration</li>
          </ul>
          <button className="plan-btn outline">Get Started Free</button>
        </div>

        <div className="pricing-card featured">
          <div className="plan-name">Pro</div>
          <div className="plan-price"><span className="gradient-text">$49</span></div>
          <div className="plan-period">per month · billed annually</div>
          <ul className="plan-features">
            <li className="plan-feature"><span className="plan-feature-icon">✓</span> Unlimited generations</li>
            <li className="plan-feature"><span className="plan-feature-icon">✓</span> GPT-4o + Claude 3.5</li>
            <li className="plan-feature"><span className="plan-feature-icon">✓</span> All premium templates</li>
            <li className="plan-feature"><span className="plan-feature-icon">✓</span> Custom domains</li>
            <li className="plan-feature"><span className="plan-feature-icon">✓</span> AI chat assistant</li>
            <li className="plan-feature"><span className="plan-feature-icon">✓</span> Priority generation</li>
          </ul>
          <button className="plan-btn filled">Start Pro Trial →</button>
        </div>

        <div className="pricing-card">
          <div className="plan-name">Enterprise</div>
          <div className="plan-price">Custom</div>
          <div className="plan-period">Volume pricing available</div>
          <ul className="plan-features">
            <li className="plan-feature"><span className="plan-feature-icon">✓</span> Unlimited everything</li>
            <li className="plan-feature"><span className="plan-feature-icon">✓</span> All AI models + fine-tuning</li>
            <li className="plan-feature"><span className="plan-feature-icon">✓</span> SSO & SAML</li>
            <li className="plan-feature"><span className="plan-feature-icon">✓</span> Dedicated infra</li>
            <li className="plan-feature"><span className="plan-feature-icon">✓</span> SLA guarantee</li>
            <li className="plan-feature"><span className="plan-feature-icon">✓</span> 24/7 support</li>
          </ul>
          <button className="plan-btn outline">Contact Sales →</button>
        </div>
      </div>
    </div>
  );
}
