import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatOpenAI } from "@langchain/openai";
import { PromptTemplate } from "@langchain/core/prompts"
import { StringOutputParser } from "@langchain/core/output_parsers"
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { NextResponse } from "next/server";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { loadSummarizationChain } from 'langchain/chains';

import { RunnableSequence } from "@langchain/core/runnables";

import { writeFile } from "fs/promises";
import path from "path";
import os from "os";
import prisma from "../../../lib/db";

import { currentUser } from '@clerk/nextjs/server';


import { z } from "zod";
const proposalSchema = z.object({
    title: z.string().describe("Proposal Title"),
    body: z.string().describe("Proposal Body "),
});



// const llm = new ChatGoogleGenerativeAI({
//     model: "gemini-2.5-flash",
//     apiKey: "AIzaSyCr8mlM-AZaxMgy6WkjHp1P6L5NtaS0T84",
//     temperature: 0.5,
//     maxRetries: 2,
//     timeout: 60000

// });
const llm = new ChatOpenAI({
    temperature: 0.5,
    model: "gpt-4.1",

    // model: "gpt-3.5-turbo",
    apiKey: process.env.OPENAI_API_KEY,
    maxRetries: 2,
    timeout: 60000

});


const resumeAnalyser = PromptTemplate.fromTemplate(
    `
    You are a helpful assistant that works on summarizing resume.
    You are to summarize the resume provide by the user.
    {text}
    
    Please write a clear , concise and informative summary of the resume.
    
    `
)

const combinePrompt = PromptTemplate.fromTemplate(
    `
  You are an expert summarizer.

  Combine the following summaries into a single, cohesive summary of the original document:
  {text}
  `,
);


const proposerWriter = PromptTemplate.fromTemplate(
    `
    You are a helpful assistant that works on writing proposals.
    You are to write a proposal for the 
    for a user with his or her resume summary and the job description.
    
    {resumeSummary}
    {jobDescription}
    
    Please write a clear , concise and informative proposal.

    Return the proposal in JSON format.
    title: Proposal Title
    body: Proposal Body
    
    `
)



// console.log("docs", docs);

const jobDescriptions = `
I am looking for a skilled freelancer in WordPress Elementor and comfortable with custom CSS to build a homepage for my website.

I already have the design, and I need it replicated into a fully responsive WordPress homepage.

The work involves only the homepage (not the entire site).

The design must be as the design, responsive, and optimized for both desktop and mobile.

Requirements:
- Strong experience with Elementor.
- Ability to write and apply custom CSS for precise styling.
- Previous experience creating custom-designed landing pages or homepages.
- Attention to detail to match the provided design.

Deliverables:
- A WordPress homepage that matches the design.
- Responsive layout for mobile, tablet, and desktop.

Questions for Freelancer:
- How long will it take you to complete this task?
- What is your estimated budget for this project?
- Can you share examples of Elementor projects you have completed?
`


// console.log("splitDocs", splitDocs);


// const resumeChain = resumeAnalyser.pipe(llm);
const loaderChain = loadSummarizationChain(llm, {
    "type": "map_reduce", "combine_documents": true,
    resumeAnalyser,
    combinePrompt,
});


// console.log("loaderChain", loaderChain);


// const 
// const proposerWriterChain = proposerWriter.pipe(llm);


export async function POST(req) {
    const formData = await req.formData();
    const file = formData.get('file');
    const jobDescription = formData.get('jobDescription');
    const clerkId = formData.get('clerkId');
    console.log("clerkId", clerkId);


    const structureLLm = llm.withStructuredOutput(proposalSchema)


    const combinChain = RunnableSequence.from([
        loaderChain,

        (input) => {
            // console.log("input", input)
            return { resumeSummary: input.text, jobDescription }
        },
        proposerWriter,
        llm,
        new StringOutputParser()
    ])

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const tempPath = path.join(os.tmpdir(), file.name);
    await writeFile(tempPath, buffer);

    // const loader = new PDFLoader("./public/Cv.pdf",);
    const loader = new PDFLoader(tempPath,);

    const docs = await loader.load();

    const splitter = new RecursiveCharacterTextSplitter({
        chunkSize: 1000,
        chunkOverlap: 200,
    });

    const splitDocs = await splitter.splitDocuments(docs);


    try {


        const summary = await combinChain.invoke({ input_documents: splitDocs });
        const output = JSON.parse(summary);


        const proposal = await prisma.proposal.create({
            data: {
                title: output.title,
                body: output.body,
                clerkId: clerkId,
            },
        });


        return NextResponse.json(proposal)


    } catch (error) {
        console.log("error", error)
        return NextResponse.json(error)
    }
}



export async function GET(req) {
    const currentuser = await currentUser()
    const clerkId = currentuser?.id
    // console.log("user", currentuser.id)

    try {
        const proposals = await prisma.proposal.findMany(
            {
                where: {
                    clerkId: clerkId,
                },
            }
        );
        console.log("proposals", proposals)
        return NextResponse.json(proposals)
    } catch (error) {
        console.log("error", error)
        return NextResponse.json(error)
    }
}