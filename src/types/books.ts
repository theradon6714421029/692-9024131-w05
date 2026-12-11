export interface Book {
  id: number;
  title: string;
  author: string;
  category: string;
  price: number;
}

export type CreateBookBody = Omit<Book, "id">;

export type UpdateBookBody = Omit<Book, "id">;

export interface ApiResponse {
  message: "success" | "error";
  status: number;
  book?: Partial<Omit<Book, "id">> & { id?: number | string };
}