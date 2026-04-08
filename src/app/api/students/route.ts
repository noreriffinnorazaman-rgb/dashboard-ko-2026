import { NextRequest, NextResponse } from "next/server";
import { readStudents, writeStudents } from "@/lib/db";
import { Student } from "@/app/data";

export async function GET() {
  try {
    const students = readStudents();
    return NextResponse.json(students);
  } catch (error) {
    return NextResponse.json({ error: "Failed to read students" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const students = readStudents();
    const maxId = students.reduce((max: number, s: Student) => Math.max(max, s.id), 0);
    const newStudent: Student = {
      ...body,
      id: maxId + 1,
      bil: maxId + 1,
      nama: (body.nama || "").toUpperCase(),
    };
    students.push(newStudent);
    writeStudents(students);
    return NextResponse.json(newStudent, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to add student" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, ...updates } = body;
    if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

    let students = readStudents();
    const index = students.findIndex((s: Student) => s.id === id);
    if (index === -1) return NextResponse.json({ error: "Student not found" }, { status: 404 });

    students[index] = {
      ...students[index],
      ...updates,
      nama: (updates.nama || students[index].nama).toUpperCase(),
    };
    writeStudents(students);
    return NextResponse.json(students[index]);
  } catch (error) {
    return NextResponse.json({ error: "Failed to update student" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = Number(searchParams.get("id"));
    if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

    let students = readStudents();
    const filtered = students.filter((s: Student) => s.id !== id);
    if (filtered.length === students.length) {
      return NextResponse.json({ error: "Student not found" }, { status: 404 });
    }
    writeStudents(filtered);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete student" }, { status: 500 });
  }
}
