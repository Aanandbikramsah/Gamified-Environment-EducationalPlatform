import { useState, useRef, useEffect } from 'react';
import { FaComments, FaTimes, FaPaperPlane, FaRobot } from 'react-icons/fa';
import './ChatBox.css';

const ChatBox = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your Eco Learning Assistant. How can I help you today? 🌿",
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInputValue('');

    // Simulate bot response
    setTimeout(() => {
      const botResponse = generateBotResponse(inputValue);
      setMessages(prev => [
        ...prev,
        {
          id: prev.length + 1,
          text: botResponse,
          sender: 'bot',
          timestamp: new Date(),
        },
      ]);
    }, 1000);
  };

  const generateBotResponse = (userInput) => {
    const input = userInput.toLowerCase();
    
    if (input.includes('help') || input.includes('how')) {
      return "I can help you with:\n• Understanding environmental concepts\n• Finding lessons and games\n• Tracking your progress\n• Answering questions about the platform\n\nWhat would you like to know? 📚";
    }
    
    if (input.includes('game') || input.includes('play')) {
      return "Great! You can play games like:\n• Resource Tycoon - Manage resources sustainably\n• Pollution Lab - Learn about pollution\n• Ecosystem Builder - Create balanced ecosystems\n\nGo to 'Play Games' in the menu to start! 🎮";
    }
    
    if (input.includes('lesson') || input.includes('course') || input.includes('chapter')) {
      return "You can access lessons in 'My Courses'. Each chapter has:\n• Video lessons\n• Study notes\n• Interactive quizzes\n• Practice games\n\nComplete lessons to earn XP! 📖";
    }
    
    if (input.includes('xp') || input.includes('points') || input.includes('score')) {
      return "You earn XP by:\n• Completing lessons (+10 XP)\n• Taking quizzes (+10-20 XP)\n• Playing games (+40-70 XP)\n• Completing missions\n\nCheck your progress in the Dashboard! ⭐";
    }
    
    if (input.includes('badge') || input.includes('achievement')) {
      return "Badges are earned automatically when you reach milestones:\n• First Milestone - 1,000 XP\n• XP Master - 5,000 XP\n• XP Legend - 10,000 XP\n\nKeep learning to unlock more! 🏆";
    }
    
    if (input.includes('pollution') || input.includes('environment')) {
      return "Pollution affects our environment in many ways:\n• Air pollution causes respiratory problems\n• Water pollution harms aquatic life\n• Soil pollution reduces fertility\n\nCheck Chapter 2 for detailed information! 🌍";
    }
    
    if (input.includes('ecosystem') || input.includes('biodiversity')) {
      return "Ecosystems are communities of living organisms interacting with their environment. Biodiversity is crucial for ecosystem stability. Learn more in Chapter 3! 🌳";
    }
    
    if (input.includes('hello') || input.includes('hi')) {
      return "Hello! Welcome to GreenQuest Edu! 🌿 How can I assist you with your environmental learning journey today?";
    }
    
    return "That's an interesting question! I'm here to help with environmental science topics, course navigation, and platform features. Try asking about games, lessons, XP, or environmental concepts! 💚";
  };

  return (
    <>
      {!isOpen && (
        <button className="chat-toggle-btn" onClick={() => setIsOpen(true)}>
          <FaComments className="chat-icon" />
          <span className="chat-badge">Need Help?</span>
        </button>
      )}

      {isOpen && (
        <div className="chat-container">
          <div className="chat-header">
            <div className="chat-header-content">
              <FaRobot className="bot-avatar" />
              <div>
                <h3>Eco Learning Assistant</h3>
                <span className="chat-status">Online</span>
              </div>
            </div>
            <button className="chat-close-btn" onClick={() => setIsOpen(false)}>
              <FaTimes />
            </button>
          </div>

          <div className="chat-messages">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`message ${message.sender === 'user' ? 'user-message' : 'bot-message'}`}
              >
                {message.sender === 'bot' && <FaRobot className="message-avatar" />}
                <div className="message-content">
                  <p>{message.text}</p>
                  <span className="message-time">
                    {message.timestamp.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSend} className="chat-input-form">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask me anything about environmental science..."
              className="chat-input"
            />
            <button type="submit" className="chat-send-btn" disabled={!inputValue.trim()}>
              <FaPaperPlane />
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default ChatBox;

