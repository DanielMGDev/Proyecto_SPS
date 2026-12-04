"use client"

import { BookCard } from "./book-card"
import type { Phone } from "@/lib/phones"

interface BookGridProps {
  books: Phone[]
}

export function BookGrid({ books }: BookGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  )
}
