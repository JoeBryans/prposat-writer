"use client"
import React, { useEffect } from 'react'
import ReactMarkdown from 'react-markdown'

const Messages = () => {
  const [messages, setMessages] = React.useState([])

  useEffect(() => {
    async function getMessages() {
      try {
        const res = await fetch('/api/resume')
        const data = await res.json()
        setMessages(data)
        console.log(data)
      } catch (error) {
        console.log(error)
      }
    }
    getMessages()
  }, [])

  return (
    <div className='w-full h-screen  '>
      <div className='w-full flex flex-col justify-center gap-4 mt-20 '>
        {
          messages.map((message, index) => (
            <div key={index} className='text-gray-700 bg-gray-100 p-2 rounded-lg '>
              
              <ReactMarkdown>{message.body}</ReactMarkdown>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default Messages