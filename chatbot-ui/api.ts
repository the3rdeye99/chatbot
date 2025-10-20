// chatbot-ui/api.ts
import { ApiResponse, ApiError } from './types';

export class ChatbotAPI {
  private apiUrl: string;

  constructor(apiUrl: string) {
    this.apiUrl = apiUrl.replace(/\/$/, ''); // Remove trailing slash
  }

  async sendMessage(message: string): Promise<ApiResponse> {
    const response = await fetch(`${this.apiUrl}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include', // Important for session management
      body: JSON.stringify({ message }),
    });

    if (!response.ok) {
      const errorData: ApiError = await response.json();
      throw new Error(errorData.error || 'Failed to send message');
    }

    return response.json();
  }

  async clearConversation(): Promise<void> {
    const response = await fetch(`${this.apiUrl}/api/clear`, {
      method: 'POST',
      credentials: 'include',
    });

    if (!response.ok) {
      const errorData: ApiError = await response.json();
      throw new Error(errorData.error || 'Failed to clear conversation');
    }
  }

  async getMessageCount(): Promise<number> {
    const response = await fetch(`${this.apiUrl}/api/history`, {
      credentials: 'include',
    });

    if (!response.ok) {
      const errorData: ApiError = await response.json();
      throw new Error(errorData.error || 'Failed to get message count');
    }

    const data = await response.json();
    return data.messageCount;
  }

  async healthCheck(): Promise<boolean> {
    try {
      const response = await fetch(`${this.apiUrl}/api/health`);
      return response.ok;
    } catch {
      return false;
    }
  }
}
