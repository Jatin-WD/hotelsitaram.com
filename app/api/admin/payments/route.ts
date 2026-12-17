import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
const schema=z.object({bookingId:z.string().min(1),amountMinor:z.coerce.number().int().positive(),method:z.enum(["CASH","UPI","BANK_TRANSFER","MANUAL"]),note:z.string().trim().max(500).optional()});
export async function GET(){const user=await getCurrentUser();if(!user)return NextResponse.json({error:"Unauthorized"},{status:401});const payments=await prisma.payment.findMany({include:{booking:{select:{reference:true,guest:{select:{name:true}}}}},orderBy:{createdAt:"desc"},take:100});return NextResponse.json(payments);}
export async function POST(request:Request){const user=await getCurrentUser();if(!user)return NextResponse.json({error:"Unauthorized"},{status:401});if(!["SUPER_ADMIN","HOTEL_OWNER","MANAGER","ACCOUNTANT","RECEPTIONIST"].includes(user.role))return NextResponse.json({error:"Insufficient permissions"},{status:403});const parsed=schema.safeParse(await request.json());if(!parsed.success)return NextResponse.json({error:"Enter valid payment details."},{status:400});const payment=await prisma.payment.create({data:{...parsed.data,status:"PAID"}});return NextResponse.json(payment,{status:201});}
