import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { createSession } from "@/lib/auth";
const schema = z.object({ email:z.string().email(), password:z.string().min(8).max(200) });
export async function POST(request: Request) { const input = schema.safeParse(await request.json()); if (!input.success) return NextResponse.json({ error:"Enter a valid email and password." },{status:400}); const user = await prisma.user.findUnique({ where:{email:input.data.email.toLowerCase()} }); if (!user || !(await bcrypt.compare(input.data.password,user.passwordHash))) return NextResponse.json({error:"Invalid email or password."},{status:401}); await createSession(user.id); return NextResponse.json({ok:true}); }
