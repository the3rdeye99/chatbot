# Chatbot Integration Guide

This guide shows how to integrate the Chatbot into your React application.

## Backend Setup

### 1. Install Dependencies

In your chatbot project directory, install the required dependencies:

```bash
npm install express cors express-session
npm install --save-dev @types/express @types/cors @types/express-session
```

### 2. Environment Variables

Create a `.env` file in your chatbot project root:

```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3001
FRONTEND_URL=http://localhost:3000
SESSION_SECRET=your_secure_session_secret_here
NODE_ENV=development
```

### 3. Start the Backend Server

Run the API server:

```bash
# Development mode with auto-reload
npm run dev:api

# Or production mode
npm run start:api
```

The API will be available at `http://localhost:3001`

## Frontend Integration

### 1. Copy UI Components

Copy the `chatbot-ui/` folder to your React project's `src/` directory:

```
your-react-app/
├── src/
│   ├── chatbot-ui/
│   │   ├── ChatbotWidget.tsx
│   │   ├── types.ts
│   │   └── api.ts
│   └── ...
```

### 2. Install Material-UI Dependencies

In your React project, install Material-UI:

```bash
npm install @mui/material @emotion/react @emotion/styled
npm install @mui/icons-material
```

### 3. Basic Usage

Here's how to add the chatbot to any component:

```tsx
import React, { useState } from 'react';
import ChatbotWidget from './chatbot-ui/ChatbotWidget';
import { ChatbotConfig } from './chatbot-ui/types';

function App() {
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);

  const chatbotConfig: ChatbotConfig = {
    apiUrl: 'http://localhost:3001', // Your backend API URL
    position: 'bottom-right', // or 'bottom-left'
    primaryColor: '#1976d2',
    secondaryColor: '#1565c0',
    title: 'Chatbot Assistant',
    placeholder: 'Ask me about MyVoucherSystem...',
  };

  return (
    <div className="App">
      {/* Your existing app content */}
      
      {/* Trigger button - you can customize this */}
      <button onClick={() => setIsChatbotOpen(true)}>
        Open Chatbot
      </button>

      {/* Chatbot Widget */}
      <ChatbotWidget
        config={chatbotConfig}
        isOpen={isChatbotOpen}
        onToggle={() => setIsChatbotOpen(!isChatbotOpen)}
        onClose={() => setIsChatbotOpen(false)}
      />
    </div>
  );
}

export default App;
```

### 4. Advanced Usage with Custom Trigger

You can trigger the chatbot from any element:

```tsx
import React, { useState } from 'react';
import { Button, Fab, IconButton } from '@mui/material';
import { Chat as ChatIcon } from '@mui/icons-material';
import ChatbotWidget from './chatbot-ui/ChatbotWidget';

function MyComponent() {
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);

  return (
    <>
      {/* Custom trigger button */}
      <Fab
        color="primary"
        onClick={() => setIsChatbotOpen(true)}
        sx={{ position: 'fixed', bottom: 16, right: 16 }}
      >
        <ChatIcon />
      </Fab>

      {/* Or use a regular button */}
      <Button
        variant="contained"
        startIcon={<ChatIcon />}
        onClick={() => setIsChatbotOpen(true)}
      >
        Need Help?
      </Button>

      <ChatbotWidget
        config={{
          apiUrl: process.env.REACT_APP_CHATBOT_API_URL || 'http://localhost:3001',
          position: 'bottom-right',
        }}
        isOpen={isChatbotOpen}
        onToggle={() => setIsChatbotOpen(!isChatbotOpen)}
      />
    </>
  );
}
```

### 5. Environment Variables for Frontend

Add to your React app's `.env` file:

```env
REACT_APP_CHATBOT_API_URL=http://localhost:3001
```

## API Endpoints

The backend provides these endpoints:

- `GET /api/health` - Health check
- `POST /api/chat` - Send message, get response
- `POST /api/clear` - Clear conversation history
- `GET /api/history` - Get message count

## Customization

### Chatbot Configuration

```tsx
const config: ChatbotConfig = {
  apiUrl: process.env.NEXT_PUBLIC_CHATBOT_API_URL || 'http://localhost:3001',
  position: 'bottom-right', // 'bottom-right' | 'bottom-left'
  primaryColor: '#1976d2',   // Main color for buttons and header
  secondaryColor: '#1565c0', // Hover color
  title: 'MVS Assistant',    // Chat window title
  placeholder: 'Type your message...', // Input placeholder
};
```

### Styling

The chatbot uses Material-UI theming. You can customize it further by:

1. Wrapping your app with a Material-UI ThemeProvider
2. Modifying the component styles directly
3. Using CSS overrides

## Production Deployment

### Backend

1. Set `NODE_ENV=production` in your environment
2. Use a secure `SESSION_SECRET`
3. Set `FRONTEND_URL` to your production domain
4. Use HTTPS in production

### Frontend

1. Set `NEXT_PUBLIC_CHATBOT_API_URL` to your production API URL
2. Ensure CORS is properly configured for your domain

## Troubleshooting

### Common Issues

1. **CORS errors**: Make sure `FRONTEND_URL` in backend matches your frontend URL
2. **Session not persisting**: Check that `credentials: 'include'` is set in API calls
3. **API not responding**: Verify the backend is running and accessible
4. **Material-UI errors**: Ensure all required dependencies are installed

### Debug Mode

Enable debug logging by setting `NODE_ENV=development` in your backend environment.

## Support

The chatbot is designed to answer questions about MyVoucherSystem.com and provide helpful information about the platform's features and usage.
