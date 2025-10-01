import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatOpenAI } from "@langchain/openai";
import { PromptTemplate } from "@langchain/core/prompts"
import { StringOutputParser } from "@langchain/core/output_parsers"
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";

const loader = new PDFLoader("./public/Cv.pdf");

const docs = await loader.load();
console.log("docs", docs);



const llm = new ChatGoogleGenerativeAI({
    model: "gemini-2.5-flash",
    apiKey: "AIzaSyCr8mlM-AZaxMgy6WkjHp1P6L5NtaS0T84",
    temperature: 0.5,


});
// const llm = new ChatOpenAI({
//     temperature: 0.9,
//     model: "gpt-3.5-turbo",
//     apiKey: process.env.OPENAI_API_KEY,


// });

const resumeAnalyser = PromptTemplate.fromTemplate(
    `
    You are a helpful assistant that works on summarizing resume.
    You are to summarize the resume provide by the user.
    {resume}
    
    Please write a clear , concise and informative summary of the resume.
    
    `
)


const proposerWriter = PromptTemplate.fromTemplate(
    `
    You are a helpful assistant that works on writing proposals.
    You are to write a proposal for the 
    for a user with his or her resume summary and the job description.
    
    {resumeSummary}
    {jobDescription}
    
    Please write a clear , concise and informative proposal.
    
    `
)

const resumeChain = resumeAnalyser.pipe(llm);
// const proposerWriterChain = proposerWriter.pipe(llm);

   
    const summary = await resumeChain.invoke({
        resume: docs,
    });
    console.log("summary", summary);

