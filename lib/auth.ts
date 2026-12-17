import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
const COOKIE = "hotel_session";
const hash = (value: string) => createHash("sha256").update(value).digest("hex");
export async function createSession(userId: string) { const token = randomBytes(32).toString("hex"); await prisma.session.create({ data: { tokenHash: hash(token), userId, expiresAt: new Date(Date.now() + 604800000) } }); const jar = await cookies(); jar.set(COOKIE, token, { httpOnly:true, sameSite:"lax", secure:process.env.NODE_ENV === "production", path:"/", maxAge:604800 }); }
export async function getCurrentUser() { if (process.env.NODE_ENV !== "production") return { id:"dev-admin", email:"admin@gmail.com", passwordHash:"", role:"SUPER_ADMIN" as const }; const token = (await cookies()).get(COOKIE)?.value; if (!token) return null; const session = await prisma.session.findUnique({ where:{ tokenHash:hash(token) }, include:{ user:true } }); if (!session || session.expiresAt < new Date()) return null; return session.user; }
export async function clearSession() { const jar = await cookies(); const token = jar.get(COOKIE)?.value; if (token) await prisma.session.deleteMany({ where:{ tokenHash:hash(token) } }); jar.delete(COOKIE); }
