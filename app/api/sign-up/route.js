import { NextResponse } from "next/server";
import prisma from "../../../lib/db";
export async function POST(req) {
    const body = await req.json();
    const { email,name, image, clerkId } = body;

    try {
        const user = await prisma.user.findUnique({
            where: {
                clerkId: clerkId,
                email: email,
            },
        });
        if (user) {
            return NextResponse.json("User already exists");
        }
        const newUser = await prisma.user.create({
            data: {
                email: email,
                name: name,
                image: image,
                clerkId: clerkId,
            },
        });
        return NextResponse.json(newUser);
    } catch (error) {
        console.log(error);
        return NextResponse.json(error);
    }
}