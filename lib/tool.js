import { createAgent } from "langchain/agents";
import { ChatOpenAI } from "@langchain/openai";
import { tool } from "@langchain/core/tools";
import { z } from "zod";

const multiply = tool(
    ({ a, b }) => a * b,
    {
        name: "multiply",
        description: "Multiply two numbers",
        schema: z.object({
            a: z.number(),
            b: z.number(),
        }),
    }
);

const llm = new ChatOpenAI({
    model: "gpt-4o-mini",
});

const agent = await createAgent({
    llm,
    tools: [multiply],
    prompt: `
  You are a helpful math assistant.
  Use tools when needed to answer questions.
  {input}
  {agent_scratchpad}
  `,
});

const res = await agent.invoke({
    input: "What is 4 times 7?",
    agent_scratchpad: "",
});

console.log(res);
