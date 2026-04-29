"use client";

import React, { useState } from 'react';

const PROMPTS: Record<string, string> = {
  '⚡ SaaS Dashboard': 'Build a SaaS analytics dashboard with user authentication, real-time data charts, team management, and Stripe subscription billing.',
  '🛒 E-Commerce': 'Build a modern e-commerce store with product catalog, shopping cart, checkout flow, Stripe payments, and order management.',
  '💬 AI Chatbot': 'Build an AI chatbot platform with streaming responses, conversation history, multiple AI models, and user authentication.',
  '📱 Mobile App': 'Build a React Native mobile app with push notifications, offline support, authentication, and a clean modern UI.',
  '🔗 REST API': 'Build a REST API with authentication, rate limiting, documentation, webhook support, and comprehensive error handling.'
};

const FRAMEWORKS = [
  { id: 'next', icon: '▲', name: 'Next.js' },
  { id: 'vue', icon: '⬡', name: 'Vue 3' },
  { id: 'rn', icon: '⚛', name: 'React Native' },
  { id: 'flutter', icon: '🐦', name: 'Flutter' },
  { id: 'rust', icon: '🦀', name: 'Rust API' },
  { id: 'fastapi', icon: '🐍', name: 'FastAPI' },
];

export default function Hero({ onGenerate }: { onGenerate: () => void }) {
  const [promptText, setPromptText] = useState('');
  const [activeFramework, setActiveFramework] = useState('next');

  return (
    <section className="hero">
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>
      <div className="orb orb-3"></div>
      <div className="grid-bg"></div>

      <div className="hero-badge">
        <div className="badge-dot"></div>
        Powered by GPT-4o + Claude 3.5 Sonnet — Now with Vision
      </div>

      <h1 className="hero-title">
        Build Full-Stack Apps<br />
        <span className="gradient-text">with One Prompt.</span>
      </h1>

      <p className="hero-sub">
        Describe your vision in plain English. Forge generates production-ready code, handles architecture, deployment and scales with you — in seconds.
      </p>

      <div className="prompt-wrapper">
        <textarea 
          className="prompt-box" 
          placeholder='Describe your app idea… e.g. "Build a SaaS project management tool with auth, kanban boards, team collaboration, Stripe billing and a beautiful dark UI"'
          value={promptText}
          onChange={(e) => setPromptText(e.target.value)}
        ></textarea>
        <div className="prompt-footer">
          <div className="prompt-tags">
            {Object.keys(PROMPTS).map((tag) => (
              <span 
                key={tag} 
                className="prompt-tag" 
                onClick={() => setPromptText(PROMPTS[tag])}
              >
                {tag}
              </span>
            ))}
          </div>
          <button className="generate-btn" onClick={onGenerate}>
            <span>✦</span> Generate App
          </button>
        </div>
      </div>

      <div className="framework-row">
        <span className="fw-label">Built for:</span>
        {FRAMEWORKS.map((fw) => (
          <div 
            key={fw.id} 
            className={`fw-pill ${activeFramework === fw.id ? 'active' : ''}`}
            onClick={() => setActiveFramework(fw.id)}
          >
            <span>{fw.icon}</span> {fw.name}
          </div>
        ))}
      </div>

      <div className="stats-row">
        <div className="stat-item">
          <div className="stat-num">3.2M+</div>
          <div className="stat-label">Apps Generated</div>
        </div>
        <div className="stat-item">
          <div className="stat-num">&lt; 28s</div>
          <div className="stat-label">Avg Gen Time</div>
        </div>
        <div className="stat-item">
          <div className="stat-num">99.98%</div>
          <div className="stat-label">Uptime SLA</div>
        </div>
        <div className="stat-item">
          <div className="stat-num">4.9 ★</div>
          <div className="stat-label">User Rating</div>
        </div>
      </div>
    </section>
  );
}
