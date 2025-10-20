// src/cli.ts
import { SimpleBot } from "./simple-bot";
import * as readline from "readline";

// Interactive chat function
async function main() {
  const apiKey = process.env.GEMINI_API_KEY;
  
  if (!apiKey) {
    console.error("❌ Error: GEMINI_API_KEY not found in .env file");
    process.exit(1);
  }

  const bot = new SimpleBot(apiKey);
  
  // Create readline interface for user input
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  console.log("╔══════════════════════════════════════════╗");
  console.log("║       🤖 Chatbot Started!          ║");
  console.log("╚══════════════════════════════════════════╝");
  console.log("\n📝 Commands:");
  console.log("  • Type your message and press Enter");
  console.log("  • Type 'quit' or 'exit' to stop");
  console.log("  • Type 'clear' to reset conversation");
  console.log("  • Type 'history' to see message count");
  console.log("\n" + "─".repeat(50) + "\n");

  // Function to ask for input
  const askQuestion = () => {
    rl.question("You: ", async (userInput) => {
      const input = userInput.trim();

      // Handle quit command
      if (input.toLowerCase() === 'quit' || input.toLowerCase() === 'exit') {
        console.log("\n👋 Thanks for chatting! Goodbye!");
        rl.close();
        return;
      }

      // Handle clear command
      if (input.toLowerCase() === 'clear') {
        bot.clearHistory();
        console.log("🗑️  Conversation history cleared!\n");
        askQuestion();
        return;
      }

      // Handle history command
      if (input.toLowerCase() === 'history') {
        console.log(`📊 Total messages: ${bot.getMessageCount()}\n`);
        askQuestion();
        return;
      }

      // Handle empty input
      if (!input) {
        console.log("⚠️  Please type something!\n");
        askQuestion();
        return;
      }

      try {
        // Show loading indicator
        process.stdout.write("Thinking...\r");
        
        // Get response from bot
        const response = await bot.chat(input);
        
        // Clear loading indicator and show response
        process.stdout.write("\r" + " ".repeat(50) + "\r");
        console.log(`Chatbot: ${response}\n`);
        
      } catch (error: any) {
        console.error(`\n❌ Error: ${error.message}\n`);
      }

      // Ask next question
      askQuestion();
    });
  };

  // Start the conversation
  askQuestion();
}

main();
