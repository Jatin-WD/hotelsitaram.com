import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const roomSchema = z.object({ number:z.string().trim().min(1).max(20), categoryId:z.string().min(1), floor:z.coerce.number().int().min(0).max(100).optional() });
const canManage = (role:string) => ["SUPER_ADMIN","HOTEL_OWNER","MANAGER"].includes(role);
export async function GET(){const user=await getCurrentUser();if(!user)return NextResponse.json({error:"Unauthorized"},{status:401});const [categories,rooms]=await Promise.all([prisma.roomCategory.findMany({where:{active:true},orderBy:{name:"asc"}}),prisma.room.findMany({include:{category:true},orderBy:{number:"asc"}})]);return NextResponse.json({categories,rooms});}
export async function POST(request:Request){const user=await getCurrentUser();if(!user)return NextResponse.json({error:"Unauthorized"},{status:401});if(!canManage(user.role))return NextResponse.json({error:"Insufficient permissions"},{status:403});const parsed=roomSchema.safeParse(await request.json());if(!parsed.success)return NextResponse.json({error:"Enter a valid room number and category."},{status:400});try{const room=await prisma.room.create({data:parsed.data});return NextResponse.json(room,{status:201});}catch(error){if(error instanceof Error&&error.message.includes("Unique constraint"))return NextResponse.json({error:"That room number already exists."},{status:409});return NextResponse.json({error:"Unable to create room."},{status:500});}}
