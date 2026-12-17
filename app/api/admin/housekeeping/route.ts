import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
const schema=z.object({roomId:z.string().min(1),status:z.enum(["CLEAN","DIRTY","CLEANING","INSPECTION","READY","MAINTENANCE"]),note:z.string().trim().max(500).optional()});
export async function GET(){const user=await getCurrentUser();if(!user)return NextResponse.json({error:"Unauthorized"},{status:401});const records=await prisma.room.findMany({include:{category:true,housekeeping:true},orderBy:{number:"asc"}});return NextResponse.json(records);}
export async function PUT(request:Request){const user=await getCurrentUser();if(!user)return NextResponse.json({error:"Unauthorized"},{status:401});if(!["SUPER_ADMIN","HOTEL_OWNER","MANAGER","HOUSEKEEPING_STAFF"].includes(user.role))return NextResponse.json({error:"Insufficient permissions"},{status:403});const parsed=schema.safeParse(await request.json());if(!parsed.success)return NextResponse.json({error:"Enter valid housekeeping details."},{status:400});const record=await prisma.housekeepingRecord.upsert({where:{roomId:parsed.data.roomId},update:{status:parsed.data.status,note:parsed.data.note},create:parsed.data});return NextResponse.json(record);}
