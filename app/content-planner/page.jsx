"use client"
import { Checkbox } from '@/components/ui/checkbox';
import React from 'react'
import { useForm } from "react-hook-form";


const page = () => {
    return (
        <div className="w-full h-screen bg-gray-100 flex  items-start gap-4">
            <InputForm />

        </div>
    )
}

export default page


function InputForm() {
    const [formData, setFormData] = React.useState()
    const [platform, setPlatform] = React.useState([])
    const [error, setError] = React.useState(null)
    const [isLoading, setIsLoading] = React.useState(false)

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({ ...formData, [name]: value })
        console.log(name, value)
        if (name === "platform") {
            setPlatform((prev) => [...prev, value])
            console.log(platform)
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        console.log(formData)
    }



    return (
        <div className='w-96 h-full flex flex-col py-10 px-5 border-r-2 border-gray-300  '>
            <div className='flex-1'></div>


            <div className='w-full flex  gap-4 items-center flex-col '>
                {error && <span className='text-red-500 bg-red-200 text-md font-bold '>
                    {error}
                </span>}
                <div className='w-full flex flex-col gap-2'>
                    <label
                        htmlFor="file"
                        className='text-gray-700 font-bold text-sm'>
                        Topic
                    </label>
                    <input type="text"

                        className='border-2 border-gray-300 rounded-lg p-2 ' name="topic" id="topic"
                        onChange={handleChange}
                    />
                </div>

                <div className='w-full flex flex-col gap-4'>                <label className='text-gray-700 font-bold text-sm'>description</label>


                    <textarea className='border-2 border-gray-300 rounded-lg p-2 resize-none'
                        onChange={handleChange}

                        placeholder='Job Description'
                        id="description"
                        name="description"
                    />
                </div>

                <div className='w-full flex  gap-4'>

                    <select className='border-2 border-gray-300 rounded-lg p-2 '
                        name="tone"
                        onChange={handleChange}

                        placeholder='Tone'
                        id="description"
                    >
                        <option value="">Select Tone</option>
                        <option value="professional">Professional</option>

                        <option value="creative">Creative</option>
                        <option value="fun">Fun</option>
                        <option value="enthusiastic">Enthusiastic</option>
                        <option value="optimistic">Optimistic</option>


                        <option value="confident">Confident</option>
                        <option value="assertive">Assertive</option>
                        <option value="passionate">Passionate</option>
                        <option value="compassionate">Compassionate</option>

                    </select>


                </div>

                <span className='text-gray-700 font-bold text-sm'>Platform</span>
                <div className='flex gap-2 items-center flex-wrap'>
                    <div className='flex gap-2 items-center'>
                        <label className='text-gray-700 font-bold text-sm'>
                            Blog
                        </label>
                        <Checkbox name="platform" onChange={handleChange} value="blog" />
                    </div>
                    <div className='flex gap-2 items-center'>
                        <label className='text-gray-700 font-bold text-sm'>
                            YouTube
                        </label>
                        <Checkbox name="platform" onChange={handleChange} value="youtube" />
                    </div>
                    <div className='flex gap-2 items-center'>
                        <label className='text-gray-700 font-bold text-sm'>
                            Instagram
                        </label>
                        <Checkbox name="platform" onChange={handleChange} value="instagram" />
                    </div>
                    <div className='flex gap-2 items-center'>
                        <label className='text-gray-700 font-bold text-sm'>
                            LinkedIn
                        </label>
                        <Checkbox name="platform" onChange={handleChange} value="linkedin" />
                    </div>
                    <div className='flex gap-2 items-center'>
                        <label className='text-gray-700 font-bold text-sm'>
                            Facebook
                        </label>
                        <Checkbox name="platform" onChange={handleChange} value="facebook" />
                    </div>


                </div>


                <button className='bg-blue-500 text-white px-4 py-2 w-full rounded-lg cursor-pointer disabled:bg-blue-300 ' onClick={handleSubmit}

                >
                    {
                        isLoading ? <div className='flex gap-2 items-center'>
                            Generate
                            <span className='text-2xl animate-pluse  '>...</span>
                        </div> : "Generate"
                    }
                </button>
            </div>




        </div >
    )

}