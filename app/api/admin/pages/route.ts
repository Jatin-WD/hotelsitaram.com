import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const schema=z.object({slug:z.string().trim().regex(/^[a-z0-9-]+$/),title:z.string().trim().min(2).max(160),status:z.enum(["DRAFT","PUBLISHED"]).default("DRAFT"),seoTitle:z.string().trim().max(160).optional(),seoDescription:z.string().trim().max(320).optional(),sections:z.array(z.object({type:z.string().min(1),data:z.record(z.string(),z.unknown()).default({})})).default([])});
const allowed=(role:string)=>["SUPER_ADMIN","HOTEL_OWNER","MANAGER","CONTENT_EDITOR"].includes(role);
export async function GET(){const user=await getCurrentUser();if(!user)return NextResponse.json({error:"Unauthorized"},{status:401});if(!allowed(user.role))return NextResponse.json({error:"Insufficient permissions"},{status:403});return NextResponse.json(await prisma.page.findMany({orderBy:{updatedAt:"desc"}}));}
export async function POST(request:Request){const user=await getCurrentUser();if(!user)return NextResponse.json({error:"Unauthorized"},{status:401});if(!allowed(user.role))return NextResponse.json({error:"Insufficient permissions"},{status:403});const parsed=schema.safeParse(await request.json());if(!parsed.success)return NextResponse.json({error:"Enter valid structured page content."},{status:400});const data={...parsed.data,sections:parsed.data.sections as unknown as Prisma.InputJsonValue,publishedAt:parsed.data.status==="PUBLISHED"?new Date():null};const page=await prisma.page.create({data});return NextResponse.json(page,{status:201});}
