"use client";

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import GeneratorUI from '@/components/GeneratorUI';
import AppPreview from '@/components/AppPreview';
import CodeEditor from '@/components/CodeEditor';
import AIChat from '@/components/AIChat';
import Features from '@/components/Features';
import DeploySection from '@/components/DeploySection';
import Pricing from '@/components/Pricing';
import Footer from '@/components/Footer';

export default function Home() {
  const [toastVisible, setToastVisible] = useState(false);

  const handleGenerate = () => {
    setToastVisible(true);
    setTimeout(() => {
      setToastVisible(false);
    }, 4000);
  };

  return (
    <>
      <Navbar />
      
      <Hero onGenerate={handleGenerate} />
      
      <GeneratorUI />
      
      <AppPreview />
      
      <CodeEditor />
      
      <AIChat />
      
      <Features />
      
      <DeploySection />
      
      <Pricing />
      
      <Footer />

      {/* Toast Notification */}
      {toastVisible && (
        <div className="toast" style={{ display: 'flex' }}>
          <div className="toast-icon">⚡</div>
          <div>
            <div className="toast-title">Generation Started!</div>
            <div className="toast-sub">Building your app — estimated 28 seconds</div>
          </div>
        </div>
      )}
    </>
  );
}
