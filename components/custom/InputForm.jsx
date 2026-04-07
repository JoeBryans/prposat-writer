"use client"
import { UploadIcon } from 'lucide-react'
import React from 'react'
import { useRouter } from "next/navigation";
import { useUser } from "@clerk/nextjs";


const InputForm = () => {
    const currentUser = useUser();
    const unLoggedUser = currentUser?.user === null;
    const clerkId = currentUser?.user?.id
    console.log("clerkId", clerkId)

    const [jobDescription, setJobDescription] = React.useState(null)
    const [file, setFile] = React.useState(null)
    const [isLoading, setIsLoading] = React.useState(false)
    const [error, setError] = React.useState(null)
    const router = useRouter();


    async function handleChange(e) {
        const file = e.target.files[0]
        setFile(file)
    }

    async function handleSubmit(params) {

        if (file === null || jobDescription === null) {
            setError("Please upload a pdf and provide a job description")
            return
        }
        if (currentUser?.user === null || currentUser?.user === undefined) {
            setError("Please sign in to continue")
            // router.push("/sign-in")
        }
        const formdata = new FormData()
        formdata.append('file', file)
        formdata.append('jobDescription', jobDescription)
        formdata.append('clerkId', clerkId)

        try {
            setIsLoading(true)
            const respons = await fetch('/api/resume', {
                method: 'POST',
                body: formdata
            })
            console.log(respons)

            const data = await respons.json()
            if (respons.ok) {
                setIsLoading(false)
                setError(null)

                console.log(data)
            } else {
                setIsLoading(false)
                setError(data)
            }
            console.log(data)

        } catch (error) {
            setIsLoading(false)
            console.log(error)
            setError(error)

        }


    }

    return (
        <div className='w-96 h-full flex flex-col justify-end py-10 px-5 border-r-2 border-gray-300  '>
            {/* <div className='flex-1'>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat officia, a dolorem atque asperiores ipsa quae obcaecati libero harum veritatis ducimus tempora aut sunt, ex reprehenderit ab quisquam, suscipit inventore?
            </div> */}

            {/* upload pdf and text */}

            {error && <span className='text-red-500 bg-red-200 text-md font-bold '>
                {error}
            </span>}
            <div className='w-full flex  gap-4 items-center flex-col '>
                <div className='w-full flex flex-col gap-4'>
                    <label
                        htmlFor="file"
                        className='text-gray-700 text-sm gap-2 border-2 px-1.5 rounded-lg flex flex-col items-center cursor-pointer'>
                        <UploadIcon className='w-5 h-5' />
                        Upload pdf
                    </label>
                    <input type="file"
                        accept='.pdf, .txt, .docx, .doc, .xls, .zip'
                        className='border-2 border-gray-300 rounded-lg p-2 hidden' name="file" id="file"
                        onChange={handleChange}
                    />
                </div>
                <div className='w-full '>
                    <label className='text-gray-700 font-bold text-sm'>Work Proposal Title and Short Description</label>
                    <div className='w-full flex flex-col gap-4'>

                        <textarea className='border-2 border-gray-300 rounded-lg p-2 resize-none' name="jobDescription"
                            onChange={(e) => setJobDescription(e.target.value)}
                            value={jobDescription}
                            placeholder='Job Description'
                            id="jobDescription" />

                        <button className='bg-blue-500 text-white px-4 py-2 rounded-lg cursor-pointer disabled:bg-blue-300 ' onClick={handleSubmit}
                            disabled={file === null || jobDescription === null}
                        >
                            {
                                isLoading ? <div className='flex gap-2 items-center'>
                                    Generate
                                    <span className='text-2xl animate-pluse  '>...</span>
                                </div> : "Generate"
                            }
                        </button>
                    </div>


                </div>
            </div>

        </div>
    )
}

export default InputForm