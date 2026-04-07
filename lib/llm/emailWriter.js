import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { z } from "zod";
import dotenv from "dotenv";
dotenv.config();

const schema = z.object({
    title: z.string().describe("The title of the letter"),
    body: z.string().describe("The body of the letter"),
})

const model = new ChatGoogleGenerativeAI({
    apiKey: process.env.GOOGLE_API_KEY,
    // temperature: 0.5,
    model: "gemini-2.5-flash",

})

const prompt = ChatPromptTemplate.fromMessages([
    ["system", "You are an email writer. Write a clear and concise with a professional tone. Keep it short and to the point. Do not include any unnecessary information. Do not add any extra information. at least 1000 words."],

    ["human", `
        write an email for with this porpuse:{topic}
        
        `],

]);

const llmWithStructureOutput = model.withStructuredOutput(schema);

const chain=prompt.pipe(llmWithStructureOutput);

const res=await chain.invoke({
    topic: "I want to write an email to my boss about the new web site project I am to working on."
})
console.log(res)