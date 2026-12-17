import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
export async function GET(){const user=await getCurrentUser();if(!user)return NextResponse.json({error:"Unauthorized"},{status:401});if(!["SUPER_ADMIN","HOTEL_OWNER","MANAGER","RECEPTIONIST","ACCOUNTANT"].includes(user.role))return NextResponse.json({error:"Insufficient permissions"},{status:403});const guests=await prisma.guest.findMany({include:{bookings:{select:{reference:true,status:true,checkIn:true,checkOut:true,totalMinor:true},orderBy:{checkIn:"desc"}}},orderBy:{createdAt:"desc"},take:200});return NextResponse.json(guests);}
