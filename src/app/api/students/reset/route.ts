import { NextResponse } from "next/server";
import { writeStudents } from "@/lib/db";
import { initialStudents } from "@/app/data";

export async function POST() {
  try {
    writeStudents([...initialStudents]);
    return NextResponse.json({ success: true, count: initialStudents.length });
  } catch (error) {
    return NextResponse.json({ error: "Failed to reset data" }, { status: 500 });
  }
}
