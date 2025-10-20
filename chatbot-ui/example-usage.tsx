// chatbot-ui/example-usage.tsx
// This is an example showing how to use the ChatbotWidget in your React app

import React, { useState } from 'react';
import { 
  Button, 
  Fab, 
  IconButton, 
  AppBar, 
  Toolbar, 
  Typography,
  Box,
  Container
} from '@mui/material';
import { 
  Chat as ChatIcon, 
  Help as HelpIcon,
  Support as SupportIcon 
} from '@mui/icons-material';
import ChatbotWidget from './ChatbotWidget';
import { ChatbotConfig } from './types';

// Example 1: Basic usage with a simple button
export function BasicExample() {
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);

  const config: ChatbotConfig = {
    apiUrl: process.env.REACT_APP_CHATBOT_API_URL || 'http://localhost:3001',
    position: 'bottom-right',
  };

  return (
    <div>
      <Button
        variant="contained"
        startIcon={<ChatIcon />}
        onClick={() => setIsChatbotOpen(true)}
      >
        Open Chatbot
      </Button>

      <ChatbotWidget
        config={config}
        isOpen={isChatbotOpen}
        onToggle={() => setIsChatbotOpen(!isChatbotOpen)}
      />
    </div>
  );
}

// Example 2: Floating Action Button (FAB)
export function FabExample() {
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);

  const config: ChatbotConfig = {
    apiUrl: process.env.REACT_APP_CHATBOT_API_URL || 'http://localhost:3001',
    position: 'bottom-right',
    primaryColor: '#4caf50',
    secondaryColor: '#388e3c',
    title: 'Chatbot Support',
  };

  return (
    <>
      <Fab
        color="primary"
        onClick={() => setIsChatbotOpen(true)}
        sx={{ 
          position: 'fixed', 
          bottom: 16, 
          right: 16,
          zIndex: 1000 
        }}
      >
        <ChatIcon />
      </Fab>

      <ChatbotWidget
        config={config}
        isOpen={isChatbotOpen}
        onToggle={() => setIsChatbotOpen(!isChatbotOpen)}
      />
    </>
  );
}

// Example 3: Multiple trigger buttons
export function MultipleTriggersExample() {
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);

  const config: ChatbotConfig = {
    apiUrl: process.env.REACT_APP_CHATBOT_API_URL || 'http://localhost:3001',
    position: 'bottom-left',
    primaryColor: '#ff9800',
    secondaryColor: '#f57c00',
    title: 'Need Help?',
    placeholder: 'Ask me anything about MyVoucherSystem...',
  };

  return (
    <Box>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            MyVoucherSystem
          </Typography>
          
          <IconButton
            color="inherit"
            onClick={() => setIsChatbotOpen(true)}
            title="Get Help"
          >
            <HelpIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 4 }}>
        <Typography variant="h4" gutterBottom>
          Welcome to MyVoucherSystem
        </Typography>
        
        <Typography variant="body1" paragraph>
          This is your main application content. Users can get help by clicking
          any of the help buttons or the floating chat button.
        </Typography>

        <Box sx={{ display: 'flex', gap: 2, mt: 4 }}>
          <Button
            variant="outlined"
            startIcon={<SupportIcon />}
            onClick={() => setIsChatbotOpen(true)}
          >
            Get Support
          </Button>
          
          <Button
            variant="text"
            startIcon={<ChatIcon />}
            onClick={() => setIsChatbotOpen(true)}
          >
            Chat with Assistant
          </Button>
        </Box>
      </Container>

      <ChatbotWidget
        config={config}
        isOpen={isChatbotOpen}
        onToggle={() => setIsChatbotOpen(!isChatbotOpen)}
      />
    </Box>
  );
}

// Example 4: Custom styling and positioning
export function CustomStyledExample() {
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);

  const config: ChatbotConfig = {
    apiUrl: process.env.REACT_APP_CHATBOT_API_URL || 'http://localhost:3001',
    position: 'bottom-left',
    primaryColor: '#9c27b0',
    secondaryColor: '#7b1fa2',
    title: 'Chatbot Assistant',
    placeholder: 'How can I help you today?',
  };

  return (
    <div>
      {/* Custom styled trigger button */}
      <Button
        variant="contained"
        onClick={() => setIsChatbotOpen(true)}
        sx={{
          background: 'linear-gradient(45deg, #9c27b0 30%, #e91e63 90%)',
          borderRadius: 3,
          px: 4,
          py: 1.5,
          textTransform: 'none',
          fontSize: '1.1rem',
          boxShadow: '0 3px 5px 2px rgba(156, 39, 176, .3)',
          '&:hover': {
            background: 'linear-gradient(45deg, #7b1fa2 30%, #c2185b 90%)',
          },
        }}
        startIcon={<ChatIcon />}
      >
        Start Conversation
      </Button>

      <ChatbotWidget
        config={config}
        isOpen={isChatbotOpen}
        onToggle={() => setIsChatbotOpen(!isChatbotOpen)}
      />
    </div>
  );
}

// Main example component that shows all variations
export default function ChatbotExamples() {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom align="center">
        Chatbot Integration Examples
      </Typography>
      
      <Typography variant="body1" paragraph align="center" color="text.secondary">
        Here are different ways to integrate the Chatbot into your React application.
        Make sure your backend API is running on port 3001.
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4, mt: 4 }}>
        <Box>
          <Typography variant="h5" gutterBottom>1. Basic Button</Typography>
          <BasicExample />
        </Box>

        <Box>
          <Typography variant="h5" gutterBottom>2. Floating Action Button</Typography>
          <FabExample />
        </Box>

        <Box>
          <Typography variant="h5" gutterBottom>3. Multiple Triggers</Typography>
          <MultipleTriggersExample />
        </Box>

        <Box>
          <Typography variant="h5" gutterBottom>4. Custom Styling</Typography>
          <CustomStyledExample />
        </Box>
      </Box>
    </Container>
  );
}
