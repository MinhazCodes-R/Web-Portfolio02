import { NextResponse } from "next/server";
import { getOSSData } from "@/lib/oss";

export async function GET() {
  try {
    return NextResponse.json(await getOSSData());
  } catch (error) {
    console.error("Failed to load OSS contributions", error);
    return NextResponse.json({ error: "Could not load contributions" }, { status: 502 });
  }
}
