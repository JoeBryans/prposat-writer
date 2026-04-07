import { tool } from "@langchain/core/tools";
import { z } from "zod";
import { ChatOpenAI } from "@langchain/openai";
import dotenv from "dotenv";
import { PromptTemplate } from "@langchain/core/prompts";
import { AgentExecutor, createToolCallingAgent } from "langchain/agents";

dotenv.config();

const output = tool(
    async ({ input }) => {
        console.log(input);
        return input;
    },
    {
        name: "output",
        description: "output",
        schema: z.object({
            input: z.string(),
        }),
    }
);

const multiply = tool(
    async ({ a, b }) => a * b,
    {
        name: "multiply",
        description: "Calculate the product of two numbers",
        schema: z.object({
            a: z.number(),
            b: z.number(),
        }),
    }
);
const Addinition = tool(
    async ({ a, b }) => a * b,
    {
        name: "addinition",
        description: "Calculate the sum of two numbers",
        schema: z.object({
            a: z.number(),
            b: z.number(),
        }),
    }
);

const model = new ChatOpenAI({
    modelName: "gpt-4o-mini",         // <-- updated key
    temperature: 0,                   // deterministic (helps force the tool call)
    apiKey: process.env.OPENAI_API_KEY,
});

const promptTemplate = PromptTemplate.fromTemplate(`
     you are a helpful assistant .
     user request: {input}

     {agent_scratchpad},
    `)


const agent = await createToolCallingAgent(
    {
        llm: model,
        tools: [multiply, Addinition, output],
        prompt: promptTemplate,
    }
)

const executor = new AgentExecutor({
    agent,
    tools: [multiply, Addinition, output],
});

const result = await executor.invoke({
    input: "What is the product of 2 and 3?",
});

console.log(result);
