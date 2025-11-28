import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ChatBoat = () => {
  console.log('ChatBoat component loaded');
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { type: 'bot', text: 'Ahoy! Welcome aboard the ESG Navigator! 🚢' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const esgResponses = {
    'hello': 'Ahoy there! Ready to sail through ESG waters?',
    'help': 'I can help you navigate ESG compliance, reporting standards, and sustainability metrics!',
    'default': 'Interesting question! Our ESG platform can help you navigate these waters.'
  };

  const sendMessage = async (message) => {
    if (!message.trim()) return;
    setMessages(prev => [...prev, { type: 'user', text: message }]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const response = esgResponses.default;
      setMessages(prev => [...prev, { type: 'bot', text: response }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <>
      <motion.div
        className="chat-boat-button"
        onClick={() => {
          console.log('Boat clicked, isOpen:', !isOpen);
          setIsOpen(!isOpen);
        }}
        animate={{ y: [0, -10, 0], rotate: [-2, 2, -2] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        style={{ 
          position: 'fixed', 
          bottom: '20px', 
          right: '20px', 
          zIndex: 1000, 
          cursor: 'pointer'
        }}
      >
        <div className="boat">
          <div className="boat-body"></div>
          <div className="boat-sail"></div>
          <div className="boat-flag"></div>
        </div>
        <div className="water-waves">
          <motion.div className="wave wave-1" animate={{ x: [-20, 20, -20] }} transition={{ duration: 2, repeat: Infinity }} />
          <motion.div className="wave wave-2" animate={{ x: [20, -20, 20] }} transition={{ duration: 2.5, repeat: Infinity }} />
          <motion.div className="wave wave-3" animate={{ x: [-15, 15, -15] }} transition={{ duration: 1.8, repeat: Infinity }} />
        </div>
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <div
            style={{
              position: 'fixed',
              bottom: '120px',
              right: '20px',
              width: '350px',
              height: '500px',
              background: '#FFFF00',
              border: '5px solid #FF0000',
              borderRadius: '20px',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
              zIndex: 1001,
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <div style={{ background: '#00FF00', padding: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: 'white', fontWeight: '600' }}>ESG Navigator</span>
              <button onClick={() => setIsOpen(false)} style={{ background: 'rgba(255, 255, 255, 0.2)', color: 'white', border: 'none', borderRadius: '50%', width: '30px', height: '30px', cursor: 'pointer' }}>×</button>
            </div>

            <div style={{ flex: 1, padding: '20px', background: '#FFFFFF', overflowY: 'auto' }}>
              {messages.map((msg, index) => {
                console.log('Rendering message:', msg);
                return (
                  <div key={index} style={{ display: 'flex', gap: '10px', marginBottom: '15px', alignItems: 'flex-start' }}>
                    {msg.type === 'bot' && (
                      <div style={{ 
                        width: '40px', 
                        height: '40px', 
                        background: 'linear-gradient(135deg, #ffffff 0%, #f0f8ff 100%)', 
                        border: '2px solid #4FC3F7',
                        borderRadius: '50%', 
                        display: 'flex', 
                        flexDirection: 'column',
                        alignItems: 'center', 
                        justifyContent: 'center',
                        flexShrink: 0,
                        boxShadow: '0 4px 15px rgba(79, 195, 247, 0.3)'
                      }}>
                        <div style={{ display: 'flex', gap: '4px', marginBottom: '2px' }}>
                          <div style={{ width: '3px', height: '3px', borderRadius: '50%', background: '#333' }}></div>
                          <div style={{ width: '3px', height: '3px', borderRadius: '50%', background: '#333' }}></div>
                        </div>
                        <div style={{ width: '8px', height: '3px', border: '1px solid #333', borderTop: 'none', borderRadius: '0 0 8px 8px' }}></div>
                      </div>
                    )}
                    <div style={{ 
                      backgroundColor: msg.type === 'bot' ? 'rgba(255, 255, 255, 0.9)' : 'linear-gradient(135deg, #4FC3F7 0%, #29B6F6 100%)', 
                      color: msg.type === 'bot' ? '#333' : 'white', 
                      padding: '12px 16px', 
                      borderRadius: '18px',
                      maxWidth: '80%',
                      boxShadow: msg.type === 'bot' ? '0 2px 10px rgba(79, 195, 247, 0.1)' : '0 4px 15px rgba(79, 195, 247, 0.3)',
                      border: msg.type === 'bot' ? '1px solid rgba(79, 195, 247, 0.3)' : 'none'
                    }}>
                      {msg.text}
                    </div>
                  </div>
                );
              })}
              
              {isTyping && (
                <div style={{ display: 'flex', gap: '10px', marginBottom: '15px', alignItems: 'flex-start' }}>
                  <div style={{ 
                    width: '40px', 
                    height: '40px', 
                    background: 'linear-gradient(135deg, #ffffff 0%, #fff8e1 100%)', 
                    border: '2px solid #F59E0B',
                    borderRadius: '50%', 
                    display: 'flex', 
                    flexDirection: 'column',
                    alignItems: 'center', 
                    justifyContent: 'center',
                    flexShrink: 0,
                    animation: 'pulse 1s infinite',
                    boxShadow: '0 4px 15px rgba(245, 158, 11, 0.3)',
                    position: 'relative'
                  }}>
                    <div style={{ display: 'flex', gap: '4px', marginBottom: '2px' }}>
                      <div style={{ width: '3px', height: '3px', borderRadius: '50%', background: '#333' }}></div>
                      <div style={{ width: '3px', height: '3px', borderRadius: '50%', background: '#333' }}></div>
                    </div>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#F59E0B' }}></div>
                    <div style={{ position: 'absolute', top: '-8px', display: 'flex', gap: '2px' }}>
                      <div style={{ width: '2px', height: '2px', borderRadius: '50%', background: '#F59E0B', animation: 'float 1s infinite' }}></div>
                      <div style={{ width: '2px', height: '2px', borderRadius: '50%', background: '#F59E0B', animation: 'float 1s infinite 0.3s' }}></div>
                      <div style={{ width: '2px', height: '2px', borderRadius: '50%', background: '#F59E0B', animation: 'float 1s infinite 0.6s' }}></div>
                    </div>
                  </div>
                  <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', color: '#333', padding: '12px 16px', borderRadius: '18px', border: '1px solid rgba(79, 195, 247, 0.3)' }}>
                    Thinking...
                  </div>
                </div>
              )}
            </div>

            <div style={{ padding: '20px', background: '#CCCCCC', display: 'flex', gap: '10px' }}>
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage(inputValue)}
                placeholder="Ask about ESG compliance..."
                style={{ flex: 1, padding: '12px 16px', border: '1px solid rgba(79, 195, 247, 0.3)', borderRadius: '25px', outline: 'none', background: 'rgba(255, 255, 255, 0.9)' }}
              />
              <button onClick={() => sendMessage(inputValue)} style={{ width: '45px', height: '45px', borderRadius: '50%', background: 'linear-gradient(135deg, #4FC3F7 0%, #29B6F6 100%)', border: 'none', color: 'white', cursor: 'pointer', fontSize: '16px' }}>⚓</button>
            </div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBoat;