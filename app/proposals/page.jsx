import InputForm from '../../components/custom/InputForm'
import Messages from '../../components/custom/Messages'
import React from 'react'

const page = () => {
  return (
    <div className="w-full h-screen bg-gray-100 flex  items-start gap-4">

      <InputForm />

      <Messages />


    </div>
  )
}

export default page