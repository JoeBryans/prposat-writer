import { StringOutputParser } from "@langchain/core/output_parsers";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

const model = new ChatGoogleGenerativeAI(
    {
        model: "gemini-2.5-flash",
        temperature: 0.5,
        // maxTokens: 1000,
    }
)
export async function POST(req) {
    const topic = await req.json()

    const prompt = ChatPromptTemplate.fromMessages([["system",
        `
        You are a professional content planner. 
        Your job is to create a content plan that will give engaging and can be used for different social media platforms.

        Write clear and concise content from the user provided topic.

        
        `],
    ["human",

        `
    topic of the content:{topic}
        `
    ]
    ]
    )
    const chain = prompt.pipe(model).pipe(new StringOutputParser())

    const res = await chain.invoke({
        topic: "ai invention and innovation"
    })

    console.log("res: ", res)



}