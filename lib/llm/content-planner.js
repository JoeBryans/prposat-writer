import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { z } from "zod";
import dotenv from "dotenv";
dotenv.config();

const schema = z.object({
    title: z.string().describe("The title of the  content or blog post"),
    sugession: z.array(z.string()).describe("The sugessions for the content or blog post"),
    plan: z.array(z.string()).describe("The plan for the content or blog post"),
    summary: z.string().describe("The summary of the content or blog post"),
})

const model = new ChatGoogleGenerativeAI({
    apiKey: process.env.GOOGLE_API_KEY,
    // temperature: 0.5,
    model: "gemini-2.5-flash",

})

const prompt = ChatPromptTemplate.fromMessages([
    ["system", `You are an content planner. Write a clear and concise content plan with a professional tone.
    provide suggestions if any.
        `],

    ["human", `
        write an email for with this porpuse:{topic}
        
        `],

]);

const llmWithStructureOutput = model.withStructuredOutput(schema);

const chain=prompt.pipe(llmWithStructureOutput);

const res=await chain.invoke({
    topic: "ai inovation and development"
})
console.log(res)