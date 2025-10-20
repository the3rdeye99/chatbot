// chatbot-ui/types.ts
export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface ChatbotConfig {
  apiUrl: string;
  position?: 'bottom-right' | 'bottom-left';
  primaryColor?: string;
  secondaryColor?: string;
  title?: string;
  placeholder?: string;
}

export interface ChatbotProps {
  config: ChatbotConfig;
  isOpen: boolean;
  onToggle: () => void;
  onClose?: () => void;
}

export interface ApiResponse {
  response: string;
  messageCount: number;
}

export interface ApiError {
  error: string;
  details?: string;
}
