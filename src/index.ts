import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { config } from "dotenv";
import { createInterface } from "readline";
import { BufferMemory } from "langchain/memory";
import { ConversationChain } from "langchain/chains";

config();

const r = createInterface({ input: process.stdin, output: process.stdout });

const llm = new ChatGoogleGenerativeAI({
  model: "gemini-2.0-flash",
  apiKey: process.env.GEMINI_API_KEY!,
});

const memory = new BufferMemory({
  returnMessages: true,
  memoryKey: "history",
});

const chain = new ConversationChain({ llm, memory });

const askLLM = () => {
  r.question("user: ", async (input) => {
    if (input !== "exit") {
      const { response } = await chain.invoke({ input });
      console.log(`ai: ${response}`);

      askLLM();
    } else process.exit(0);
  });
};

askLLM();
