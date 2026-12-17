import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
const schema=z.object({email:z.string().email(),password:z.string().min(12),role:z.enum(["HOTEL_OWNER","MANAGER","RECEPTIONIST","ACCOUNTANT","HOUSEKEEPING_STAFF","CONTENT_EDITOR"])})
export async function GET(){const user=await getCurrentUser();if(!user)return NextResponse.json({error:"Unauthorized"},{status:401});if(!["SUPER_ADMIN","HOTEL_OWNER","MANAGER"].includes(user.role))return NextResponse.json({error:"Insufficient permissions"},{status:403});return NextResponse.json(await prisma.user.findMany({select:{id:true,email:true,role:true,createdAt:true},orderBy:{createdAt:"desc"}}));}
export async function POST(request:Request){const user=await getCurrentUser();if(!user||user.role!=="SUPER_ADMIN")return NextResponse.json({error:"Only the super admin can create staff."},{status:403});const parsed=schema.safeParse(await request.json());if(!parsed.success)return NextResponse.json({error:"Enter valid staff details."},{status:400});const passwordHash=await bcrypt.hash(parsed.data.password,12);try{return NextResponse.json(await prisma.user.create({data:{email:parsed.data.email.toLowerCase(),passwordHash,role:parsed.data.role},select:{id:true,email:true,role:true,createdAt:true}}),{status:201})}catch{return NextResponse.json({error:"That email is already in use."},{status:409})}}
