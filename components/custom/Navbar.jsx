"use client"
import React, { useEffect } from 'react'
import { SignedIn, SignedOut, SignInButton, SignOutButton, UserButton, useUser } from '@clerk/nextjs'
import Link from 'next/link';
const paths = [
    {
        name: "Proposals",
        href: "/proposals"
    },
    {
        name: "Content Planner",
        href: "/content-planner"
    },
    {
        name: "Email Generator",
        href: "/email"
    },
    {
        name: "Summarizer",
        href: "/summarizer"

    }
]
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
                <h1>Ai Writer</h1>


                <div className='flex items-center gap-4 p-2 text-lg font-normal'>
                    {
                        paths.map((path, index) => (
                            <Link href={path.href}
                            key={index}
                                className='hover:decoration-2 hover:underline hover:decoration-blue-500 hover:underline-offset-4 '
                            >
                                {path.name}
                            </Link>
                        ))
                    }

                    <SignedIn>
                        <UserButton />
                        <SignOutButton />
                    </SignedIn>
                    <SignedOut >
                        <Link href="/sign-in"
                         className='border p-1 rounded-lg hover:bg-gray-200 hover:text-gray-800 cursor-pointer '
                        >
                            <SignInButton />
                        </Link>
                    </SignedOut>
                </div>
            </div>
        </div>
    )
}

export default Navbar