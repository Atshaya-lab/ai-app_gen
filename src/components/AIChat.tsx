"use client";

import React, { useState } from 'react';

export default function AIChat() {
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'ai',
      time: '2:41 PM',
      content: (
        <>
          I've finished generating your SaaS dashboard! Here's a summary of what was built:<br/><br/>
          ✦ <strong>14 React components</strong> — Dashboard, Sidebar, MetricCard, Chart, DataTable and more<br/>
          ✦ <strong>8 API routes</strong> — Auth, metrics, users, billing, webhooks<br/>
          ✦ <strong>Prisma schema</strong> with User, Organization, Subscription models<br/>
          ✦ <strong>Stripe integration</strong> with webhook handler<br/><br/>
          What would you like to modify or add?
        </>
      )
    },
    {
      id: 2,
      role: 'user',
      time: '2:43 PM',
      content: 'Add a dark mode toggle and make all the cards have a glassmorphism effect with a subtle purple border on hover.'
    },
    {
      id: 3,
      role: 'ai',
      time: '2:43 PM',
      content: (
        <>
          Perfect! Updating both. Here's the dark mode toggle added to your Header:
          <div className="code-snippet">
            <div className="code-snippet-header">
              <span className="snippet-lang">Header.tsx</span>
              <button className="copy-btn">Copy</button>
            </div>
            <span className="kw">import</span> {"{"} Moon, Sun {"}"} <span className="kw">from</span> <span className="str">'lucide-react'</span><br/>
            <span className="kw">import</span> {"{"} <span className="fn">useTheme</span> {"}"} <span className="kw">from</span> <span className="str">'next-themes'</span><br/><br/>
            <span className="kw">const</span> {"{"} <span className="var">theme</span>, <span className="fn">setTheme</span> {"}"} = <span className="fn">useTheme</span>()<br/><br/>
            &lt;<span className="tag">button</span> <span className="attr">onClick</span>={"{"}() =&gt; <span className="fn">setTheme</span>(<br/>
            &nbsp;&nbsp;theme === <span className="str">'dark'</span> ? <span className="str">'light'</span> : <span className="str">'dark'</span><br/>
            ){"}"}&gt;<br/>
            &nbsp;&nbsp;{"{"}theme === <span className="str">'dark'</span> ? &lt;<span className="tag">Sun</span>/&gt; : &lt;<span className="tag">Moon</span>/&gt;{"}"}<br/>
            &lt;/<span className="tag">button</span>&gt;
          </div>
          <div className="action-btns">
            <button className="action-btn">✓ Apply Changes</button>
            <button className="action-btn">👁 Preview</button>
            <button className="action-btn" style={{ background: 'rgba(239,68,68,0.1)', borderColor: 'rgba(239,68,68,0.2)', color: '#f87171' }}>✕ Reject</button>
          </div>
        </>
      )
    }
  ]);
  const [isTyping, setIsTyping] = useState(true);

  const handleSend = () => {
    if (!inputText.trim()) return;
    
    setMessages([...messages, {
      id: Date.now(),
      role: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      content: inputText
    }]);
    setInputText('');
    setIsTyping(true);
    
    setTimeout(() => {
      setIsTyping(false);
    }, 2000);
  };

  return (
    <div className="chat-section">
      <div className="section-tag">AI Assistant</div>
      <h2 className="section-title">Your intelligent <span className="gradient-text">dev partner</span></h2>
      <p className="section-sub">Iterate, debug, redesign and extend your app through natural conversation.</p>

      <div className="chat-layout">
        {/* Chat Window */}
        <div className="chat-window">
          <div className="chat-header">
            <div className="chat-header-left">
              <div className="ai-avatar">⬡</div>
              <div>
                <div className="ai-name">Forge AI</div>
                <div className="ai-status">Online & ready</div>
              </div>
            </div>
            <div className="model-badge">GPT-4o</div>
          </div>

          <div className="chat-messages">
            {messages.map((msg) => (
              <div key={msg.id} className={`msg ${msg.role === 'user' ? 'user' : ''}`}>
                <div className={`msg-avatar ${msg.role === 'ai' ? 'ai-msg' : 'user-msg'}`}>
                  {msg.role === 'ai' ? '⬡' : 'AK'}
                </div>
                <div className="msg-body">
                  <div className={`msg-bubble ${msg.role === 'ai' ? 'ai' : 'user'}`}>
                    {msg.content}
                  </div>
                  <div className="msg-time">{msg.time}</div>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="msg">
                <div className="msg-avatar ai-msg">⬡</div>
                <div className="msg-body">
                  <div className="typing-indicator">
                    <div className="typing-dots">
                      <div className="typing-dot"></div>
                      <div className="typing-dot"></div>
                      <div className="typing-dot"></div>
                    </div>
                    <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Applying glassmorphism to all cards...</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="chat-input-area">
            <div className="chat-input-box">
              <textarea 
                className="chat-input" 
                rows={1} 
                placeholder="Ask Forge AI to modify, debug or extend your app..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
              ></textarea>
              <button className="send-btn" onClick={handleSend}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                  <path d="M22 2L11 13M22 2L15 22 11 13 2 9l20-7z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Side Panel */}
        <div className="side-panel">
          <div className="panel-section">
            <div className="panel-section-title">Quick Actions</div>
            <div className="suggestion-item">
              <div className="suggestion-icon">🎨</div>
              <div className="suggestion-text">
                <strong>Redesign the landing page</strong>
                Change hero layout and color scheme
              </div>
            </div>
            <div className="suggestion-item">
              <div className="suggestion-icon">📊</div>
              <div className="suggestion-text">
                <strong>Add more chart types</strong>
                Area, donut, scatter charts
              </div>
            </div>
            <div className="suggestion-item">
              <div className="suggestion-icon">🔔</div>
              <div className="suggestion-text">
                <strong>Add notification system</strong>
                Real-time alerts and inbox
              </div>
            </div>
            <div className="suggestion-item">
              <div className="suggestion-icon">🌐</div>
              <div className="suggestion-text">
                <strong>Add i18n support</strong>
                Multi-language with next-intl
              </div>
            </div>
          </div>

          <div className="panel-section">
            <div className="panel-section-title">Context Usage</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Tokens used</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: '#a78bfa' }}>72%</span>
            </div>
            <div className="ctx-bar"><div className="ctx-fill"></div></div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6 }}>36,200 / 50,000 tokens</div>
          </div>

          <div className="panel-section">
            <div className="panel-section-title">Change History</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <div style={{ width: 26, height: 26, borderRadius: 7, background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, flexShrink: 0 }}>✓</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>Dashboard generated</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>14 components · 2 min ago</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <div style={{ width: 26, height: 26, borderRadius: 7, background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, flexShrink: 0, color: '#a78bfa' }}>⟳</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>Dark mode toggle</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Applying now...</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
