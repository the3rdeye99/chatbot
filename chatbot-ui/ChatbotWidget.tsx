// chatbot-ui/ChatbotWidget.tsx
import React, { useState, useEffect, useRef } from 'react';
import {
  Box,
  Paper,
  TextField,
  IconButton,
  Typography,
  CircularProgress,
  Alert,
  Divider,
  List,
  ListItem,
  ListItemText,
  Chip,
  Fade,
  Slide,
} from '@mui/material';
import {
  Send as SendIcon,
  Close as CloseIcon,
  Chat as ChatIcon,
  Clear as ClearIcon,
  Refresh as RefreshIcon,
} from '@mui/icons-material';
import { Message, ChatbotProps } from './types';
import { ChatbotAPI } from './api';

const ChatbotWidget: React.FC<ChatbotProps> = ({ 
  config, 
  isOpen, 
  onToggle, 
  onClose 
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isConnected, setIsConnected] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const api = useRef(new ChatbotAPI(config.apiUrl));

  // Auto-scroll to bottom when new messages arrive
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Check API health on mount
  useEffect(() => {
    const checkHealth = async () => {
      const healthy = await api.current.healthCheck();
      setIsConnected(healthy);
    };
    checkHealth();
  }, []);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue.trim(),
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);
    setError(null);

    try {
      const response = await api.current.sendMessage(userMessage.content);
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.response,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (err: any) {
      setError(err.message || 'Failed to send message');
      console.error('Chat error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearConversation = async () => {
    try {
      await api.current.clearConversation();
      setMessages([]);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to clear conversation');
    }
  };

  const handleKeyPress = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSendMessage();
    }
  };

  const handleClose = () => {
    if (onClose) {
      onClose();
    } else {
      onToggle();
    }
  };

  const position = config.position || 'bottom-right';
  const isRight = position === 'bottom-right';

  return (
    <>
      {/* Chat Button */}
      <Fade in={!isOpen}>
        <Box
          sx={{
            position: 'fixed',
            bottom: 20,
            [isRight ? 'right' : 'left']: 20,
            zIndex: 1000,
          }}
        >
          <IconButton
            onClick={onToggle}
            sx={{
              backgroundColor: config.primaryColor || '#1976d2',
              color: 'white',
              width: 60,
              height: 60,
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              '&:hover': {
                backgroundColor: config.secondaryColor || '#1565c0',
                transform: 'scale(1.05)',
              },
              transition: 'all 0.2s ease-in-out',
            }}
          >
            <ChatIcon sx={{ fontSize: 28 }} />
          </IconButton>
        </Box>
      </Fade>

      {/* Chat Window */}
      <Slide
        direction="up"
        in={isOpen}
        mountOnEnter
        unmountOnExit
      >
        <Paper
          elevation={8}
          sx={{
            position: 'fixed',
            bottom: 20,
            [isRight ? 'right' : 'left']: 20,
            width: 400,
            height: 500,
            maxHeight: '80vh',
            display: 'flex',
            flexDirection: 'column',
            zIndex: 1001,
            borderRadius: 2,
            overflow: 'hidden',
          }}
        >
          {/* Header */}
          <Box
            sx={{
              backgroundColor: config.primaryColor || '#1976d2',
              color: 'white',
              p: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <ChatIcon />
              <Typography variant="h6" component="div">
                {config.title || 'Chatbot Assistant'}
              </Typography>
              {!isConnected && (
                <Chip
                  label="Offline"
                  size="small"
                  color="error"
                  sx={{ ml: 1 }}
                />
              )}
            </Box>
            <Box>
              <IconButton
                onClick={handleClearConversation}
                size="small"
                sx={{ color: 'white', mr: 1 }}
                title="Clear conversation"
              >
                <RefreshIcon />
              </IconButton>
              <IconButton
                onClick={handleClose}
                size="small"
                sx={{ color: 'white' }}
              >
                <CloseIcon />
              </IconButton>
            </Box>
          </Box>

          {/* Messages */}
          <Box
            sx={{
              flex: 1,
              overflow: 'auto',
              p: 1,
              backgroundColor: '#fafafa',
            }}
          >
            {messages.length === 0 ? (
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '100%',
                  textAlign: 'center',
                  color: 'text.secondary',
                }}
              >
                <ChatIcon sx={{ fontSize: 48, mb: 2, opacity: 0.5 }} />
                <Typography variant="body2">
                  Hi! I'm your assistant
                  <br />
                  How can I help you today?
                </Typography>
              </Box>
            ) : (
              <List sx={{ p: 0 }}>
                {messages.map((message) => (
                  <ListItem
                    key={message.id}
                    sx={{
                      flexDirection: message.role === 'user' ? 'row-reverse' : 'row',
                      alignItems: 'flex-start',
                      px: 1,
                    }}
                  >
                    <Box
                      sx={{
                        maxWidth: '80%',
                        backgroundColor: message.role === 'user' 
                          ? (config.primaryColor || '#1976d2')
                          : 'white',
                        color: message.role === 'user' ? 'white' : 'text.primary',
                        borderRadius: 2,
                        p: 1.5,
                        boxShadow: 1,
                      }}
                    >
                      <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>
                        {message.content}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          display: 'block',
                          mt: 0.5,
                          opacity: 0.7,
                          fontSize: '0.7rem',
                        }}
                      >
                        {message.timestamp.toLocaleTimeString()}
                      </Typography>
                    </Box>
                  </ListItem>
                ))}
                {isLoading && (
                  <ListItem sx={{ justifyContent: 'center' }}>
                    <CircularProgress size={24} />
                  </ListItem>
                )}
                <div ref={messagesEndRef} />
              </List>
            )}

            {error && (
              <Alert
                severity="error"
                sx={{ m: 1 }}
                action={
                  <IconButton
                    size="small"
                    onClick={() => setError(null)}
                  >
                    <CloseIcon />
                  </IconButton>
                }
              >
                {error}
              </Alert>
            )}
          </Box>

          {/* Input */}
          <Box sx={{ p: 2, backgroundColor: 'white' }}>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <TextField
                fullWidth
                multiline
                maxRows={3}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={config.placeholder || 'Type your message...'}
                disabled={isLoading || !isConnected}
                size="small"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                  },
                }}
              />
              <IconButton
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isLoading || !isConnected}
                sx={{
                  backgroundColor: config.primaryColor || '#1976d2',
                  color: 'white',
                  '&:hover': {
                    backgroundColor: config.secondaryColor || '#1565c0',
                  },
                  '&:disabled': {
                    backgroundColor: 'grey.300',
                  },
                }}
              >
                <SendIcon />
              </IconButton>
            </Box>
          </Box>
        </Paper>
      </Slide>
    </>
  );
};

export default ChatbotWidget;
