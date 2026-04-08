import fs from "fs";
import path from "path";
import { Student } from "@/app/data";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "students.json");

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

export function readStudents(): Student[] {
  ensureDataDir();
  if (!fs.existsSync(DATA_FILE)) {
    const { initialStudents } = require("@/app/data");
    fs.writeFileSync(DATA_FILE, JSON.stringify(initialStudents, null, 2), "utf-8");
    return initialStudents;
  }
  const raw = fs.readFileSync(DATA_FILE, "utf-8");
  return JSON.parse(raw);
}

export function writeStudents(students: Student[]) {
  ensureDataDir();
  fs.writeFileSync(DATA_FILE, JSON.stringify(students, null, 2), "utf-8");
}
