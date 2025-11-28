import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { type: 'bot', text: 'Hello! I\'m your ESG Intelligence Assistant. How can I help you with sustainability and ESG compliance today?' }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getESGResponse = (question) => {
    const responses = {
      'frameworks': 'E-S-Genius supports 50+ ESG frameworks including GRI Standards, SASB, TCFD, EU Taxonomy, CSRD, CDP, UN Global Compact, and SDGs. Our platform automatically maps your data to multiple frameworks simultaneously.',
      'ai monitoring': 'Our AI monitoring system provides 24/7 continuous intelligence with real-time data processing, automated risk detection, predictive analytics, and instant alerts for ESG compliance issues.',
      'pricing': 'We offer three main plans: ESG Starter (perfect for SMEs), ESG Professional (comprehensive for growing enterprises), and ESG Enterprise (global organizations). Each plan includes different coverage levels and features.',
      'industries': 'We serve Manufacturing, Financial Services, Technology, Energy & Utilities, Healthcare, and Retail & Consumer industries with industry-specific ESG solutions and compliance requirements.',
      'features': 'Key features include automated ESG reporting, real-time monitoring, AI-powered analytics, multi-framework compliance, carbon footprint tracking, stakeholder portals, and custom integrations.',
      'compliance': 'Our platform ensures compliance with global ESG standards including GRI, SASB, TCFD, EU Taxonomy, CSRD, and regional regulations across 195 countries.',
      'support': 'We provide 24/7 support, dedicated success managers for enterprise clients, ESG training programs, consulting services, and a comprehensive knowledge base.'
    };

    const lowerQuestion = question.toLowerCase();
    for (const [key, response] of Object.entries(responses)) {
      if (lowerQuestion.includes(key)) {
        return response;
      }
    }
    return 'I\'m here to help with ESG compliance, frameworks, features, pricing, and industry solutions. Feel free to ask about any aspect of our ESG intelligence platform!';
  };

  const sendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage = { type: 'user', text: inputText };
    setMessages(prev => [...prev, userMessage]);
    const currentInput = inputText;
    setInputText('');
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:3001/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: currentInput })
      });

      if (response.ok) {
        const data = await response.json();
        const botMessage = { type: 'bot', text: data.answer || getESGResponse(currentInput) };
        setMessages(prev => [...prev, botMessage]);
      } else {
        throw new Error('Server error');
      }
    } catch (error) {
      // Fallback to pre-defined ESG responses
      const fallbackMessage = { type: 'bot', text: getESGResponse(currentInput) };
      setMessages(prev => [...prev, fallbackMessage]);
    }

    setIsLoading(false);
  };

  const quickQuestions = [
    'What ESG frameworks do you support?',
    'How does AI monitoring work?',
    'Tell me about pricing plans',
    'What industries do you serve?'
  ];

  return (
    <>
      {/* Chat Button */}
      <motion.button
        className="chat-button"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={{ 
          boxShadow: isOpen ? '0 0 30px rgba(79, 70, 229, 0.5)' : '0 0 20px rgba(79, 70, 229, 0.3)'
        }}
      >
        {isOpen ? '✕' : '🤖'}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="chat-window"
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            transition={{ duration: 0.3 }}
          >
            <div className="chat-header">
              <div className="chat-avatar">🤖</div>
              <div>
                <h4>ESG Assistant</h4>
                <span>Online • AI-Powered</span>
              </div>
            </div>

            <div className="chat-messages">
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  className={`message ${message.type}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {message.text}
                </motion.div>
              ))}
              
              {isLoading && (
                <motion.div
                  className="message bot loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="quick-questions">
              {quickQuestions.map((question, index) => (
                <button
                  key={index}
                  className="quick-question"
                  onClick={() => {
                    setInputText(question);
                    sendMessage();
                  }}
                >
                  {question}
                </button>
              ))}
            </div>

            <div className="chat-input">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Ask about ESG compliance, frameworks, or features..."
                disabled={isLoading}
              />
              <button onClick={sendMessage} disabled={isLoading || !inputText.trim()}>
                ➤
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;