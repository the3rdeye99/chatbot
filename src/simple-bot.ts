// src/simple-bot.ts
import { GoogleGenerativeAI } from "@google/generative-ai";
import * as dotenv from "dotenv";
import * as readline from "readline";  // ✅ Add this import

dotenv.config();

interface Message {
  role: "user" | "assistant";
  content: string;
}

export class SimpleBot {
  private genAI: GoogleGenerativeAI;
  private model: any;
  private history: Message[] = [];

  constructor(apiKey: string) {
    this.genAI = new GoogleGenerativeAI(apiKey);
    this.model = this.genAI.getGenerativeModel({ 
      model: "gemini-2.0-flash" 
    });
  }

  async chat(userMessage: string): Promise<string> {
    this.history.push({ role: "user", content: userMessage });
    const prompt = this.buildPrompt();
    const result = await this.model.generateContent(prompt);
    const response = result.response.text();
    this.history.push({ role: "assistant", content: response });
    return response;
  }

  private buildPrompt(): string {
    // Build detailed system instructions
    let prompt = `
  You are a Chatbot.
  
  ## Your Role:
  // TODO: Add your role section
  
  ## About:
  // TODO: Add about section
 
  
  ## How You Should Respond:
  // TODO: Add how you should respond section
  
  
  ## What You Should Do:
  // TODO: Add what you should do section
  
  ## What You Should NOT Do:
  // TODO: Add what you should not do section
  
  ---
  
  Conversation History:
  `;
  
    // Add conversation history
    this.history.forEach(msg => {
      prompt += `${msg.role}: ${msg.content}\n`;
    });
  
    return prompt;
  }

  clearHistory() {
    this.history = [];
  }

  getMessageCount(): number {
    return this.history.length;
  }
}

// CLI functionality moved to src/cli.ts