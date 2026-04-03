'use client';

import { useState, useEffect, useRef } from 'react';
import styles from './ChatArea.module.css';

export default function ChatArea({
  messages,
  loading,
  loadingState,
  onSendMessage,
}) {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const examplePrompts = [
    'Create a landing page for my startup',
    'Write a blog post about AI',
    'Generate a business plan',
    'Design a mobile app UI',
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = () => {
    if (input.trim()) {
      onSendMessage(input);
      setInput('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className={styles.chatArea}>
      <div className={styles.messagesContainer}>
        {messages.length === 0 ? (
          <div className={styles.welcome}>
            <h1>What do you want to build today?</h1>
            <p>Ask Doro.ai anything and get instant results</p>

            <div className={styles.examplePrompts}>
              {examplePrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  className={styles.exampleBtn}
                  onClick={() => onSendMessage(prompt)}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`${styles.message} ${styles[`message${msg.type}`]}`}
            >
              <div className={styles.messageHeader}>
                <span className={styles.messageType}>
                  {msg.type === 'user'
                    ? 'You'
                    : msg.type === 'error'
                    ? 'Error'
                    : 'Doro AI'}
                </span>
                <span className={styles.messageTime}>{msg.timestamp}</span>
              </div>
              <div className={styles.messageContent}>
                {msg.type === 'ai' && msg.content.analysis ? (
                  <>
                    <div className={styles.messageBlock}>
                      <h4>Analysis</h4>
                      <p>{msg.content.analysis}</p>
                    </div>
                    <div className={styles.messageBlock}>
                      <h4>Content</h4>
                      <p>{msg.content.content}</p>
                    </div>
                    <div className={styles.messageBlock}>
                      <h4>Final Result</h4>
                      <p>{msg.content.final}</p>
                    </div>
                  </>
                ) : (
                  <p>{msg.content}</p>
                )}
              </div>
            </div>
          ))
        )}

        {loading && (
          <div className={`${styles.message} ${styles.messageLoading}`}>
            <div className={styles.loadingSpinner}></div>
            <span className={styles.loadingText}>{loadingState}</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className={styles.inputArea}>
        <div className={styles.inputWrapper}>
          <textarea
            className={styles.input}
            placeholder="Type your prompt here... (Shift+Enter for new line)"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={loading}
            rows="3"
          />
          <button
            className={styles.sendBtn}
            onClick={handleSend}
            disabled={loading || !input.trim()}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
