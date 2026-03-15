import React from "react";
import { Link } from "react-router-dom";
import { Book } from "../data/books";
import { useCart } from "../context/CartContext";
import { Button } from "./ui/Button";
import { ShoppingCart, Star } from "lucide-react";
import { motion } from "framer-motion";

interface BookCardProps {
  book: Book;
  key?: string | number;
}

export function BookCard({ book }: BookCardProps) {
  const { addToCart } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="group flex flex-col overflow-hidden rounded-xl bg-card shadow-sm border border-border transition-all hover:shadow-md"
    >
      <Link to={`/book/${book.id}`} className="relative aspect-[3/4] overflow-hidden">
        <img
          src={book.coverImage}
          alt={book.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {book.isNew && (
          <span className="absolute left-2 top-2 rounded-full bg-brand-orange px-2 py-1 text-xs font-bold text-white">
            NEW
          </span>
        )}
        {book.isBestSeller && !book.isNew && (
          <span className="absolute left-2 top-2 rounded-full bg-yellow-500 px-2 py-1 text-xs font-bold text-white">
            BESTSELLER
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1 flex items-center gap-1 text-xs text-yellow-500">
          <Star className="h-3 w-3 fill-current" />
          <span>{book.rating}</span>
          <span className="text-gray-400">({book.reviews})</span>
        </div>
        <Link to={`/book/${book.id}`} className="mb-1 line-clamp-1 font-semibold hover:text-brand-orange transition-colors">
          {book.title}
        </Link>
        <p className="mb-3 text-sm text-gray-500 dark:text-gray-400">{book.author}</p>
        <div className="mt-auto flex items-center justify-between">
          <div className="flex flex-col">
            <span className="font-bold text-lg">৳{book.price}</span>
            {book.originalPrice && (
              <span className="text-xs text-gray-400 line-through">৳{book.originalPrice}</span>
            )}
          </div>
          <Button
            size="sm"
            onClick={() => addToCart(book)}
            className="rounded-full w-10 h-10 p-0"
            aria-label="Add to cart"
          >
            <ShoppingCart className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
