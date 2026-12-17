import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const raw = await request.text();
  const signature = request.headers.get("x-razorpay-signature");
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!signature || !secret) return NextResponse.json({ error: "Webhook is not configured." }, { status: 503 });
  const expected = crypto.createHmac("sha256", secret).update(raw).digest("hex");
  if (signature.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return NextResponse.json({ error: "Invalid webhook signature." }, { status: 401 });
  const event = JSON.parse(raw) as { event?: string; payload?: { payment?: { entity?: { id?: string; status?: string; notes?: { bookingId?: string } } } } };
  const entity = event.payload?.payment?.entity;
  const bookingId = entity?.notes?.bookingId;
  if (!entity?.id || !bookingId) return NextResponse.json({ received: true });
  const payment = await prisma.payment.findFirst({ where: { bookingId, gatewayRef: entity.id } });
  if (!payment) return NextResponse.json({ received: true });
  const paid = event.event === "payment.captured" || entity.status === "captured";
  await prisma.payment.update({ where: { id: payment.id }, data: { status: paid ? "PAID" : event.event === "payment.failed" ? "FAILED" : payment.status } });
  if (paid) await prisma.booking.update({ where: { id: bookingId }, data: { status: "CONFIRMED" } });
  return NextResponse.json({ received: true });
}
