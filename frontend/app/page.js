'use client';

import { useState, useEffect, useRef } from 'react';
import Sidebar from '@/components/Sidebar';
import ChatArea from '@/components/ChatArea';
import styles from './page.module.css';

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingState, setLoadingState] = useState('');
  const [credits, setCredits] = useState(10);
  const [selectedCategory, setSelectedCategory] = useState('Students');
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [userId] = useState('demo-user');

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

  const handleSendMessage = async (input) => {
    if (!input.trim()) return;

    if (credits <= 0) {
      setShowUpgradeModal(true);
      return;
    }

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: input,
      category: selectedCategory,
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);
    setLoadingState('Planning...');

    try {
      const response = await fetch(`${API_URL}/api/run`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          input,
          userId,
          category: selectedCategory,
        }),
      });

      if (!response.ok) {
        if (response.status === 402) {
          setShowUpgradeModal(true);
          setMessages((prev) => prev.slice(0, -1));
          setLoading(false);
          return;
        }
        throw new Error('API Error');
      }

      const data = await response.json();
      setCredits(data.creditsRemaining);

      // Simulate log streaming
      for (const log of data.logs) {
        setLoadingState(log);
        await new Promise((resolve) => setTimeout(resolve, 500));
      }

      const aiMessage = {
        id: Date.now() + 1,
        type: 'ai',
        content: data.data || 'No response',
        logs: data.logs,
        timestamp: new Date().toLocaleTimeString(),
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage = {
        id: Date.now() + 1,
        type: 'error',
        content: `Error: ${error.message}`,
        timestamp: new Date().toLocaleTimeString(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
      setLoadingState('');
    }
  };

  const handleNewTask = () => {
    setMessages([]);
  };

  const handleUpgrade = async () => {
    try {
      const response = await fetch(`${API_URL}/api/user/${userId}/upgrade`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        setCredits(data.newCredits);
        setShowUpgradeModal(false);
      }
    } catch (error) {
      console.error('Upgrade error:', error);
    }
  };

  return (
    <div className={styles.container}>
      <Sidebar
        credits={credits}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        onNewTask={handleNewTask}
        onUpgrade={() => setShowUpgradeModal(true)}
      />
      <ChatArea
        messages={messages}
        loading={loading}
        loadingState={loadingState}
        onSendMessage={handleSendMessage}
      />
      {showUpgradeModal && (
        <UpgradeModal
          onClose={() => setShowUpgradeModal(false)}
          onUpgrade={handleUpgrade}
        />
      )}
    </div>
  );
}

function UpgradeModal({ onClose, onUpgrade }) {
  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h2>Upgrade to Premium</h2>
        <p>Get 500 credits and unlock unlimited access to Doro.ai features.</p>
        <div className={styles.modalButtons}>
          <button className={styles.btnCancel} onClick={onClose}>
            Cancel
          </button>
          <button className={styles.btnUpgrade} onClick={onUpgrade}>
            Upgrade Now
          </button>
        </div>
      </div>
    </div>
  );
}
