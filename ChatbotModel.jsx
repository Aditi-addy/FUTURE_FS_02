import React from 'react';
import ChatBot from 'react-simple-chatbot';
import { ThemeProvider } from 'styled-components';

// Theme styling
const theme = {
  background: '#f5f8fb',
  fontFamily: 'Arial',
  headerBgColor: '#673ab7',
  headerFontColor: '#fff',
  headerFontSize: '18px',
  botBubbleColor: '#673ab7',
  botFontColor: '#fff',
  userBubbleColor: '#fff',
  userFontColor: '#4a4a4a',
};

// Response logic
const getResponse = (input) => {
  const text = input.toLowerCase();

  if (text.includes("guitar") || text.includes("keyboard") || text.includes("drum") || text.includes("violin")) {
    return "Yes! We offer guitars, keyboards, drums, violins, and more. Visit our 'Products' page to browse.";
  }
  if (text.includes("brand")) {
    return "We offer brands like Yamaha, Fender, Casio, Gibson, Roland, and more.";
  }
  if (text.includes("price") || text.includes("cost") || text.includes("range")) {
    return "Our instruments start from ₹2,000 and go up based on brand and type.";
  }
  if (text.includes("delivery") || text.includes("shipping")) {
    return "We deliver across India. Shipping is free for orders above ₹5,000.";
  }
  if (text.includes("return") || text.includes("refund")) {
    return "You can return instruments within 10 days. Refunds are processed within 5 working days.";
  }
  if (text.includes("support") || text.includes("contact") || text.includes("help")) {
    return "Reach us at support@melodymart.com or call 1800-987-654.";
  }

  return "I'm not sure about that. Try asking about instruments, brands, price, delivery, or support!";
};

// Steps config
const steps = [
  {
    id: 'start',
    message: '🎵 Welcome to MelodyMart! Ask me anything about our musical instruments.',
    trigger: 'userInput',
  },
  {
    id: 'userInput',
    user: true,
    trigger: 'handleInput',
  },
  {
    id: 'handleInput',
    message: ({ previousValue }) => getResponse(previousValue),
    trigger: 'userInput',
  },
];

const ChatbotModel = () => (
  <ThemeProvider theme={theme}>
    <ChatBot
      headerTitle="MelodyBot 🎶"
      steps={steps}
      floating={true}
      placeholder="Type your question here..."
    />
  </ThemeProvider>
);

export default ChatbotModel;
