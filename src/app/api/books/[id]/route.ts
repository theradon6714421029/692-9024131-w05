import { NextResponse } from "next/server";
import type { ResultSetHeader, RowDataPacket } from "mysql2/promise";
import { query } from "@/lib/db";
import type { ApiResponse, UpdateBookBody, Book } from "@/types/books";

type BookRow = Book & RowDataPacket;

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(
  request: Request,
  { params }: RouteContext
): Promise<NextResponse<Book[]>> {
  const { id } = await params;
  const books = await query<BookRow[]>({
    query: "SELECT * FROM books WHERE id = ?",
    values: [id],
  });
  return NextResponse.json(books, { status: 200 });
}

export async function PUT(
  request: Request,
  { params }: RouteContext
): Promise<NextResponse<ApiResponse>> {
  const { id } = await params;
  const { title, author, category, price }: UpdateBookBody = await request.json();

  const result = await query<ResultSetHeader>({
    query: "UPDATE books SET title = ?, author = ?, category = ?, price = ? WHERE id = ?",
    values: [title, author, category, price, id],
  });

  const success = result.affectedRows > 0;
  return NextResponse.json(
    {
      message: success ? "success" : "error",
      status: success ? 200 : 404,
      book: { id, title, author, category, price },
    },
    { status: success ? 200 : 404 }
  );
}

export async function DELETE(
  request: Request,
  { params }: RouteContext
): Promise<NextResponse<ApiResponse>> {
  const { id } = await params;

  const result = await query<ResultSetHeader>({
    query: "DELETE FROM books WHERE id = ?",
    values: [id],
  });

  const success = result.affectedRows > 0;
  return NextResponse.json(
    {
      message: success ? "success" : "error",
      status: success ? 200 : 404,
      book: { id },
    },
    { status: success ? 200 : 404 }
  );
}