"use client";

import React, { useState } from 'react';

const FILES = [
  { id: 'app', name: 'app/', type: 'folder', indent: 1 },
  { id: 'page.tsx', name: 'page.tsx', type: 'file', indent: 2 },
  { id: 'layout.tsx', name: 'layout.tsx', type: 'file', indent: 2 },
  { id: 'loading.tsx', name: 'loading.tsx', type: 'file', indent: 2 },
  { id: 'components', name: 'components/', type: 'folder', indent: 1 },
  { id: 'Dashboard.tsx', name: 'Dashboard.tsx', type: 'file', indent: 2 },
  { id: 'Sidebar.tsx', name: 'Sidebar.tsx', type: 'file', indent: 2 },
  { id: 'MetricCard.tsx', name: 'MetricCard.tsx', type: 'file', indent: 2 },
  { id: 'Chart.tsx', name: 'Chart.tsx', type: 'file', indent: 2 },
  { id: 'api', name: 'api/', type: 'folder', indent: 1 },
  { id: 'auth.ts', name: 'auth.ts', type: 'file', indent: 2 },
  { id: 'metrics.ts', name: 'metrics.ts', type: 'file', indent: 2 },
  { id: 'lib', name: 'lib/', type: 'folder', indent: 1 },
  { id: 'db.ts', name: 'db.ts', type: 'file', indent: 2 },
  { id: 'utils.ts', name: 'utils.ts', type: 'file', indent: 2 },
  { id: 'stripe.ts', name: 'stripe.ts', type: 'file', indent: 2 },
  { id: 'prisma', name: 'prisma/', type: 'folder', indent: 0 },
  { id: 'schema.prisma', name: 'schema.prisma', type: 'file', indent: 1 },
];

const TABS = [
  { id: 'dash', label: 'Dashboard.tsx', color: '#a78bfa' },
  { id: 'metric', label: 'MetricCard.tsx', color: '#60a5fa' },
  { id: 'db', label: 'db.ts', color: '#34d399' },
];

export default function CodeEditor() {
  const [activeFile, setActiveFile] = useState('page.tsx');
  const [activeTab, setActiveTab] = useState('dash');

  return (
    <div className="code-section">
      <div className="section-tag">Code Editor</div>
      <h2 className="section-title">Full access to <span className="gradient-text">every line</span></h2>
      <p className="section-sub">AI-generated code you actually own. Edit, extend and refactor with AI assistance.</p>

      <div className="code-grid">
        {/* File Tree */}
        <div className="file-tree">
          <div className="file-tree-header">
            Explorer
            <span style={{ cursor: 'pointer', color: 'var(--text-muted)' }}>+</span>
          </div>
          <div className="file-item folder">▾ src/</div>
          {FILES.map(file => (
            <div 
              key={file.id} 
              className={`file-item ${file.type === 'folder' ? 'folder' : ''} ${file.indent > 0 ? `indent${file.indent}` : ''} ${activeFile === file.id ? 'active' : ''}`}
              onClick={() => setActiveFile(file.id)}
            >
              {file.type === 'folder' ? '▾ ' : '📄 '}{file.name}
            </div>
          ))}
        </div>

        {/* Code Editor */}
        <div className="code-editor">
          <div className="editor-tabs">
            {TABS.map(tab => (
              <div 
                key={tab.id} 
                className={`editor-tab ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <div className="tab-dot" style={{ background: tab.color }}></div>
                {tab.label}
              </div>
            ))}
          </div>
          <div className="code-content">
            <div className="code-line"><span className="line-num">1</span><span className="line-code"><span className="cm">// AI Generated — Forge v2.4.1 ✦</span></span></div>
            <div className="code-line"><span className="line-num">2</span><span className="line-code"><span className="kw">import</span> <span className="var">React</span>, {"{"} useState, useEffect {"}"} <span className="kw">from</span> <span className="str">'react'</span></span></div>
            <div className="code-line"><span className="line-num">3</span><span className="line-code"><span className="kw">import</span> {"{"} <span className="fn">MetricCard</span>, <span className="fn">RevenueChart</span>, <span className="fn">UserTable</span> {"}"} <span className="kw">from</span> <span className="str">'@/components'</span></span></div>
            <div className="code-line"><span className="line-num">4</span><span className="line-code"><span className="kw">import</span> {"{"} <span className="fn">useMetrics</span> {"}"} <span className="kw">from</span> <span className="str">'@/hooks/useMetrics'</span></span></div>
            <div className="code-line"><span className="line-num">5</span><span className="line-code"><span className="kw">import type</span> {"{"} <span className="type">DashboardProps</span>, <span className="type">Metric</span> {"}"} <span className="kw">from</span> <span className="str">'@/types'</span></span></div>
            <div className="code-line"><span className="line-num">6</span><span className="line-code"></span></div>
            <div className="code-line highlighted"><span className="line-num">7</span><span className="line-code"><span className="kw">export default function</span> <span className="fn">Dashboard</span>({"{"} userId {"}"}: <span className="type">DashboardProps</span>) {"{"}</span></div>
            <div className="code-line highlighted"><span className="line-num">8</span><span className="line-code">  <span className="kw">const</span> {"{"} <span className="var">metrics</span>, <span className="var">loading</span>, <span className="var">error</span> {"}"} = <span className="fn">useMetrics</span>(userId)</span></div>
            <div className="code-line highlighted"><span className="line-num">9</span><span className="line-code">  <span className="kw">const</span> [<span className="var">timeRange</span>, <span className="fn">setTimeRange</span>] = <span className="fn">useState</span>&lt;<span className="type">string</span>&gt;(<span className="str">'30d'</span>)</span></div>
            <div className="code-line"><span className="line-num">10</span><span className="line-code"></span></div>
            <div className="code-line"><span className="line-num">11</span><span className="line-code">  <span className="kw">if</span> (loading) <span className="kw">return</span> &lt;<span className="tag">DashboardSkeleton</span> /&gt;</span></div>
            <div className="code-line"><span className="line-num">12</span><span className="line-code">  <span className="kw">if</span> (error) <span className="kw">return</span> &lt;<span className="tag">ErrorState</span> <span className="attr">message</span>={"{"}error.<span className="var">message</span>{"}"} /&gt;</span></div>
            <div className="code-line"><span className="line-num">13</span><span className="line-code"></span></div>
            <div className="code-line"><span className="line-num">14</span><span className="line-code">  <span className="kw">return</span> (</span></div>
            <div className="code-line"><span className="line-num">15</span><span className="line-code">    &lt;<span className="tag">main</span> <span className="attr">className</span>=<span className="str">"min-h-screen bg-[#06060f] text-white"</span>&gt;</span></div>
            <div className="code-line"><span className="line-num">16</span><span className="line-code">      &lt;<span className="tag">header</span> <span className="attr">className</span>=<span className="str">"flex items-center justify-between p-6"</span>&gt;</span></div>
            <div className="code-line"><span className="line-num">17</span><span className="line-code">        &lt;<span className="tag">h1</span> <span className="attr">className</span>=<span className="str">"text-2xl font-bold"</span>&gt;Dashboard&lt;/<span className="tag">h1</span>&gt;</span></div>
            <div className="code-line"><span className="line-num">18</span><span className="line-code">        &lt;<span className="tag">TimeRangeSelector</span> <span className="attr">value</span>={"{"}timeRange{"}"} <span className="attr">onChange</span>={"{"}setTimeRange{"}"} /&gt;</span></div>
            <div className="code-line"><span className="line-num">19</span><span className="line-code">      &lt;/<span className="tag">header</span>&gt;</span></div>
            <div className="code-line"><span className="line-num">20</span><span className="line-code">      &lt;<span className="tag">div</span> <span className="attr">className</span>=<span className="str">"grid grid-cols-4 gap-4 px-6"</span>&gt;</span></div>
            <div className="code-line"><span className="line-num">21</span><span className="line-code">        {"{"}metrics.<span className="fn">map</span>((metric: <span className="type">Metric</span>) =&gt; (</span></div>
            <div className="code-line"><span className="line-num">22</span><span className="line-code">          &lt;<span className="tag">MetricCard</span> <span className="attr">key</span>={"{"}metric.id{"}"} {"{"}...metric{"}"} /&gt;</span></div>
            <div className="code-line"><span className="line-num">23</span><span className="line-code">        )){ "}" }</span></div>
            <div className="code-line"><span className="line-num">24</span><span className="line-code">      &lt;/<span className="tag">div</span>&gt;</span></div>
            <div className="code-line"><span className="line-num">25</span><span className="line-code">      &lt;<span className="tag">RevenueChart</span> <span className="attr">data</span>={"{"}metrics.<span className="var">revenue</span>{"}"} <span className="attr">range</span>={"{"}timeRange{"}"} /&gt;</span></div>
            <div className="code-line"><span className="line-num">26</span><span className="line-code">    &lt;/<span className="tag">main</span>&gt;</span></div>
            <div className="code-line"><span className="line-num">27</span><span className="line-code">  )</span></div>
            <div className="code-line"><span className="line-num">28</span><span className="line-code">{"}"}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
