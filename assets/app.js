const { useState, useEffect, useRef } = wp.element;

function DoroAiApp() {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [loadingState, setLoadingState] = useState('');
    const [credits, setCredits] = useState(doroAiData.credits);
    const [selectedCategory, setSelectedCategory] = useState('Students');
    const [showUpgradeModal, setShowUpgradeModal] = useState(false);
    const messagesEndRef = useRef(null);

    const categories = ['Students', 'Business', 'Content', 'Tools'];

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSendMessage = async () => {
        if (!input.trim()) return;

        if (credits <= 0) {
            setShowUpgradeModal(true);
            return;
        }

        const userMessage = {
            type: 'user',
            content: input,
            category: selectedCategory,
            timestamp: new Date().toLocaleTimeString()
        };

        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setLoading(true);

        try {
            // Simular estados de carga
            setLoadingState('Planning...');
            await new Promise(resolve => setTimeout(resolve, 1000));

            setLoadingState('Researching...');
            await new Promise(resolve => setTimeout(resolve, 1000));

            setLoadingState('Writing...');

            const response = await fetch(doroAiData.apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-WP-Nonce': doroAiData.nonce,
                },
                body: JSON.stringify({
                    input: input,
                    category: selectedCategory
                })
            });

            if (response.status === 402) {
                setShowUpgradeModal(true);
                setMessages(prev => prev.slice(0, -1)); // Eliminar el mensaje del usuario
                setLoading(false);
                setLoadingState('');
                return;
            }

            if (!response.ok) {
                throw new Error('Error en la API');
            }

            const data = await response.json();
            setCredits(data.credits_remaining);

            const aiMessage = {
                type: 'ai',
                content: data.data || 'No se pudo procesar la solicitud',
                timestamp: new Date().toLocaleTimeString()
            };

            setMessages(prev => [...prev, aiMessage]);
        } catch (error) {
            const errorMessage = {
                type: 'error',
                content: 'Error: ' + error.message,
                timestamp: new Date().toLocaleTimeString()
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setLoading(false);
            setLoadingState('');
        }
    };

    const handleNewTask = () => {
        setMessages([]);
        setInput('');
    };

    const handleUpgradeClick = async () => {
        try {
            const response = await fetch(doroAiData.paypalSuccessUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-WP-Nonce': doroAiData.nonce,
                }
            });

            if (response.ok) {
                const data = await response.json();
                setCredits(data.new_credits);
                setShowUpgradeModal(false);
            }
        } catch (error) {
            console.error('Error al procesar el pago:', error);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    return (
        <div className="doro-ai-container">
            {/* Sidebar */}
            <div className="doro-ai-sidebar">
                <div className="doro-ai-logo">
                    <h2>Doro.ai</h2>
                </div>

                <button className="doro-ai-new-task" onClick={handleNewTask}>
                    + New Task
                </button>

                <div className="doro-ai-categories">
                    <h3>Categories</h3>
                    {categories.map(category => (
                        <button
                            key={category}
                            className={`doro-ai-category ${selectedCategory === category ? 'active' : ''}`}
                            onClick={() => setSelectedCategory(category)}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                <div className="doro-ai-credits">
                    <div className="credits-label">Credits</div>
                    <div className="credits-value">{credits}</div>
                    <button className="doro-ai-upgrade" onClick={() => setShowUpgradeModal(true)}>
                        Upgrade to Premium
                    </button>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="doro-ai-main">
                {/* Messages Area */}
                <div className="doro-ai-messages">
                    {messages.length === 0 ? (
                        <div className="doro-ai-welcome">
                            <h1>Welcome to Doro AI</h1>
                            <p>Start a new task by typing your prompt below</p>
                        </div>
                    ) : (
                        messages.map((msg, idx) => (
                            <div key={idx} className={`doro-ai-message doro-ai-message-${msg.type}`}>
                                <div className="message-header">
                                    <span className="message-type">
                                        {msg.type === 'user' ? 'You' : msg.type === 'error' ? 'Error' : 'Doro AI'}
                                    </span>
                                    <span className="message-time">{msg.timestamp}</span>
                                </div>
                                <div className="message-content">
                                    {typeof msg.content === 'string' ? (
                                        msg.content
                                    ) : (
                                        <div>
                                            {msg.content.analysis && (
                                                <div className="message-block">
                                                    <h4>Analysis</h4>
                                                    <p>{msg.content.analysis}</p>
                                                </div>
                                            )}
                                            {msg.content.content && (
                                                <div className="message-block">
                                                    <h4>Content</h4>
                                                    <p>{msg.content.content}</p>
                                                </div>
                                            )}
                                            {msg.content.result && (
                                                <div className="message-block">
                                                    <h4>Final Result</h4>
                                                    <p>{msg.content.result}</p>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))
                    )}

                    {loading && (
                        <div className="doro-ai-message doro-ai-message-loading">
                            <div className="loading-spinner"></div>
                            <span className="loading-text">{loadingState}</span>
                        </div>
                    )}

                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="doro-ai-input-area">
                    <div className="doro-ai-input-wrapper">
                        <textarea
                            className="doro-ai-input"
                            placeholder="Type your prompt here... (Shift+Enter for new line)"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={handleKeyPress}
                            disabled={loading}
                        />
                        <button
                            className="doro-ai-send-btn"
                            onClick={handleSendMessage}
                            disabled={loading || !input.trim()}
                        >
                            Send
                        </button>
                    </div>
                </div>
            </div>

            {/* Upgrade Modal */}
            {showUpgradeModal && (
                <div className="doro-ai-modal-overlay" onClick={() => setShowUpgradeModal(false)}>
                    <div className="doro-ai-modal" onClick={(e) => e.stopPropagation()}>
                        <h2>Upgrade to Premium</h2>
                        <p>You've run out of credits. Upgrade to Premium to get 500 credits and continue using Doro AI.</p>
                        <div className="modal-buttons">
                            <button className="btn-cancel" onClick={() => setShowUpgradeModal(false)}>
                                Cancel
                            </button>
                            <button className="btn-upgrade" onClick={handleUpgradeClick}>
                                Upgrade with PayPal
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

// Renderizar la aplicación React
wp.domReady(() => {
    const container = document.getElementById('doro-ai-app');
    if (container) {
        wp.element.render(<DoroAiApp />, container);
    }
});
