"use client"
import React, { useEffect } from 'react'
import { SignedIn, SignedOut, SignInButton, SignOutButton, UserButton, useUser } from '@clerk/nextjs'

const Navbar = () => {
    const currentUser = useUser();
    console.log(currentUser)
    useEffect(() => {

        async function CreateUser() {
            if (currentUser?.user === null || currentUser?.user === undefined) {
                return null
            }
            try {
                const res = await fetch('/api/sign-up', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        email: currentUser.user?.primaryEmailAddress?.emailAddress,
                        name: currentUser.user?.username,
                        image: currentUser.user.imageUrl,
                        clerkId: currentUser.user?.id,
                    })
                })
                console.log(res)
            }
            catch (error) {
                console.log(error)
            }
        }
        CreateUser()
    }, [currentUser])
    return (
        <div className='w-full p-2 bg-gray-800 text-white '>
            <div className='w-full max-w-6xl flex items-center justify-between mx-auto '>
                <h1>Proposal Writer</h1>


                <div className='flex items-center gap-4'>
                    <SignedIn>
                        <UserButton />
                        <SignOutButton />
                    </SignedIn>
                    <SignedOut>
                        <SignInButton />
                    </SignedOut>
                </div>
            </div>
        </div>
    )
}

export default Navbar