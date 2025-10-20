# Chatbot

A simple chatbot for MyVoucherSystem.com built with Google Gemini AI, Express.js, and React.

## Features

- 🤖 AI-powered responses using Google Gemini 2.0 Flash
- 💬 Interactive CLI interface
- 🌐 REST API for web integration
- ⚛️ Ready-to-use React components with Material-UI
- 🔄 Session-based conversation history
- 🎨 Customizable UI themes and positioning

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Setup

Create a `.env` file:

```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3001
FRONTEND_URL=http://localhost:3000
SESSION_SECRET=your_secure_session_secret_here
NODE_ENV=development
```

### 3. Run the Application

#### CLI Mode (Interactive Terminal)
```bash
npm start
# or for development with auto-reload
npm run dev
```

#### API Server Mode (For React Integration)
```bash
npm run start:api
# or for development with auto-reload
npm run dev:api
```

## API Endpoints

When running in API mode, the following endpoints are available:

- `GET /api/health` - Health check
- `POST /api/chat` - Send message and get AI response
- `POST /api/clear` - Clear conversation history
- `GET /api/history` - Get message count

## React Integration

See `INTEGRATION_GUIDE.md` for detailed instructions on integrating the chatbot into your React application.

### Quick React Setup

1. Copy the `chatbot-ui/` folder to your React project
2. Install Material-UI dependencies
3. Use the `ChatbotWidget` component

```tsx
import ChatbotWidget from './chatbot-ui/ChatbotWidget';

function App() {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <ChatbotWidget
      config={{ apiUrl: 'http://localhost:3001' }}
      isOpen={isOpen}
      onToggle={() => setIsOpen(!isOpen)}
    />
  );
}
```

## Project Structure

```
├── src/
│   ├── simple-bot.ts      # Core chatbot class
│   ├── cli.ts             # CLI interface
│   └── api-server.ts      # Express API server
├── chatbot-ui/            # React components (copy to your React app)
│   ├── ChatbotWidget.tsx  # Main chat widget
│   ├── types.ts          # TypeScript types
│   ├── api.ts            # API client
│   └── example-usage.tsx # Usage examples
├── INTEGRATION_GUIDE.md   # Detailed integration instructions
└── README.md             # This file
```

## Development

### Building

```bash
npm run build
```

### Running Compiled Code

```bash
npm run run-compiled
```

# Simple Chatbot

A lightweight, customizable chatbot starter built with TypeScript and Google's Gemini AI.

## Overview

This is a simple chatbot framework that can be customized for various use cases. The current implementation includes:

- Natural language conversation interface
- Conversation history management
- Customizable system prompts and behavior
- Command-line interface for testing
- Easy integration with Google's Gemini AI

## Features

- Conversational AI: Powered by Google's Gemini 2.0 Flash model
- Context Awareness: Maintains conversation history for coherent responses
- Flexible Prompting: Easily customize the bot's personality and capabilities
- Simple API: Clean interface for chat interactions
- TypeScript: Full type safety and modern JavaScript features

## License

ISC
