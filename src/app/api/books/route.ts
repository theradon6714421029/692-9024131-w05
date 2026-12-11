import { NextResponse } from "next/server";
import type { ResultSetHeader, RowDataPacket } from "mysql2/promise";
import { query } from "@/lib/db";
import type { ApiResponse, CreateBookBody, Book } from "@/types/books";

type BookRow = Book & RowDataPacket;

// 1. GET ข้อมูลทั้งหมด
export async function GET(): Promise<NextResponse<Book[]>> {
  const books = await query<BookRow[]>({
    query: "SELECT * FROM books",
  });
  return NextResponse.json(books, { status: 200 });
}

// 3. POST เพื่อเพิ่มข้อมูล
export async function POST(request: Request): Promise<NextResponse<ApiResponse>> {
  const { title, author, category, price }: CreateBookBody = await request.json();

  const result = await query<ResultSetHeader>({
    query: "INSERT INTO books (title, author, category, price) VALUES (?, ?, ?, ?)",
    values: [title, author, category, price],
  });

  const success = result.affectedRows > 0;
  return NextResponse.json(
    {
      message: success ? "success" : "error",
      status: success ? 201 : 400,
      book: { id: result.insertId, title, author, category, price },
    },
    { status: success ? 201 : 400 }
  );
}