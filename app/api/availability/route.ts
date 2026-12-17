import { NextResponse } from "next/server";
import { BookingStatus } from "@prisma/client";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const querySchema = z.object({ checkIn:z.coerce.date(), checkOut:z.coerce.date(), adults:z.coerce.number().int().min(1).max(50), children:z.coerce.number().int().min(0).max(50), rooms:z.coerce.number().int().min(1).max(20) });
const activeStatuses: BookingStatus[] = [BookingStatus.HOLD, BookingStatus.CONFIRMED, BookingStatus.CHECKED_IN];

export async function GET(request:Request) {
  const parsed = querySchema.safeParse(Object.fromEntries(new URL(request.url).searchParams.entries()));
  if (!parsed.success) return NextResponse.json({error:"Provide valid dates and guest counts."},{status:400});
  const {checkIn,checkOut,adults,children,rooms}=parsed.data;
  if (checkIn>=checkOut || checkIn<new Date(new Date().toDateString())) return NextResponse.json({error:"Check-out must be after check-in and dates cannot be in the past."},{status:400});
  const now=new Date();
  await prisma.bookingHold.updateMany({where:{status:"ACTIVE",expiresAt:{lt:now}},data:{status:"EXPIRED"}});
  const [categories,holds]=await Promise.all([
    prisma.roomCategory.findMany({where:{active:true},include:{rooms:{where:{status:"ACTIVE"},include:{bookingRooms:{where:{booking:{status:{in:activeStatuses},checkIn:{lt:checkOut},checkOut:{gt:checkIn}}}}}}}}),
    prisma.bookingHold.findMany({where:{status:"ACTIVE",expiresAt:{gt:now},checkIn:{lt:checkOut},checkOut:{gt:checkIn}}}),
  ]);
  const heldIds=new Set(holds.flatMap(hold=>Array.isArray(hold.roomIds)?hold.roomIds.filter((id):id is string=>typeof id==="string"):[]));
  const results=categories.map(category=>{const available=category.rooms.filter(room=>room.bookingRooms.length===0&&!heldIds.has(room.id));return {id:category.id,name:category.name,slug:category.slug,basePriceMinor:category.basePrice,availableRooms:available.length,roomIds:available.slice(0,rooms).map(room=>room.id),canFit:available.length>=rooms&&category.adultCapacity*available.length>=adults&&category.childCapacity*available.length>=children};}).filter(category=>category.availableRooms>0);
  return NextResponse.json({checkIn,checkOut,adults,children,rooms,results});
}
