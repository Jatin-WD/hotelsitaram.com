import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
const schema=z.object({status:z.enum(["CONFIRMED","CHECKED_IN","CHECKED_OUT","CANCELLED","NO_SHOW"])});
export async function PATCH(request:Request,{params}:{params:Promise<{id:string}>}){const user=await getCurrentUser();if(!user)return NextResponse.json({error:"Unauthorized"},{status:401});if(!["SUPER_ADMIN","HOTEL_OWNER","MANAGER","RECEPTIONIST"].includes(user.role))return NextResponse.json({error:"Insufficient permissions"},{status:403});const parsed=schema.safeParse(await request.json());if(!parsed.success)return NextResponse.json({error:"Invalid reservation status."},{status:400});const {id}=await params;const existing=await prisma.booking.findUnique({where:{id}});if(!existing)return NextResponse.json({error:"Reservation not found."},{status:404});if(existing.status==="CANCELLED"||existing.status==="CHECKED_OUT")return NextResponse.json({error:"This reservation is already closed."},{status:409});const booking=await prisma.booking.update({where:{id},data:{status:parsed.data.status}});return NextResponse.json(booking);}
