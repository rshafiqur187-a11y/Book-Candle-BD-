import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShoppingCart, Star, MessageCircle, ArrowLeft, Check, ShieldCheck, Truck } from "lucide-react";
import { books } from "../data/books";
import { useCart } from "../context/CartContext";
import { Button } from "../components/ui/Button";
import { BookCard } from "../components/BookCard";

export function BookDetails() {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  const book = books.find((b) => b.id === id);

  if (!book) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Book not found</h2>
        <Link to="/store">
          <Button variant="outline">Back to Store</Button>
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(book);
    }
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleWhatsAppOrder = () => {
    const message = `Hello Book Candle BD! I would like to order:
Title: ${book.title}
Author: ${book.author}
Price: ৳${book.price}
Quantity: ${quantity}
Total: ৳${book.price * quantity}`;
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/8801917438909?text=${encodedMessage}`, "_blank");
  };

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <Link to="/store" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-brand-orange mb-8 transition-colors">
        <ArrowLeft className="h-4 w-4" /> Back to Store
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative aspect-[3/4] w-full max-w-md mx-auto md:mx-0 rounded-2xl overflow-hidden shadow-2xl"
        >
          <img
            src={book.coverImage}
            alt={book.title}
            className="h-full w-full object-cover"
          />
          {book.isNew && (
            <span className="absolute left-4 top-4 rounded-full bg-brand-orange px-3 py-1 text-sm font-bold text-white shadow-md">
              NEW ARRIVAL
            </span>
          )}
        </motion.div>

        {/* Details Section */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col"
        >
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm font-medium text-brand-orange bg-brand-orange/10 px-2 py-1 rounded-md">
                {book.category}
              </span>
              <div className="flex items-center gap-1 text-sm text-yellow-500 ml-2">
                <Star className="h-4 w-4 fill-current" />
                <span className="font-medium text-gray-900 dark:text-gray-100">{book.rating}</span>
                <span className="text-gray-500">({book.reviews} reviews)</span>
              </div>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-2 text-gray-900 dark:text-white leading-tight">
              {book.title}
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 font-medium">
              by {book.author}
            </p>
          </div>

          <div className="flex items-end gap-4 mb-8">
            <span className="text-4xl font-bold text-gray-900 dark:text-white">৳{book.price}</span>
            {book.originalPrice && (
              <span className="text-xl text-gray-400 line-through mb-1">৳{book.originalPrice}</span>
            )}
            {book.originalPrice && (
              <span className="text-sm font-bold text-green-600 bg-green-100 px-2 py-1 rounded-md mb-2 ml-2">
                Save ৳{book.originalPrice - book.price}
              </span>
            )}
          </div>

          <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed text-lg">
            {book.description}
          </p>

          <div className="flex items-center gap-4 mb-8">
            <div className="flex items-center border border-input rounded-md h-12">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 text-gray-500 hover:text-brand-orange transition-colors"
              >
                -
              </button>
              <span className="w-8 text-center font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 text-gray-500 hover:text-brand-orange transition-colors"
              >
                +
              </button>
            </div>
            
            <Button
              size="lg"
              className="flex-1 h-12 text-base gap-2"
              onClick={handleAddToCart}
              disabled={isAdded}
            >
              {isAdded ? (
                <><Check className="h-5 w-5" /> Added to Cart</>
              ) : (
                <><ShoppingCart className="h-5 w-5" /> Add to Cart</>
              )}
            </Button>
          </div>

          <Button
            variant="outline"
            size="lg"
            className="w-full h-12 text-base gap-2 border-green-500 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 mb-8"
            onClick={handleWhatsAppOrder}
          >
            <MessageCircle className="h-5 w-5" /> Order via WhatsApp
          </Button>

          <div className="grid grid-cols-2 gap-4 pt-8 border-t border-border">
            <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
              <Truck className="h-5 w-5 text-brand-orange shrink-0" />
              <span>Delivery: Inside Dhaka ৳80, Outside ৳130</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
              <ShieldCheck className="h-5 w-5 text-brand-orange shrink-0" />
              <span>100% Original Books</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Related Books */}
      <div className="mt-24">
        <h2 className="font-serif text-3xl font-bold mb-8">You might also like</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {books
            .filter((b) => b.category === book.category && b.id !== book.id)
            .slice(0, 4)
            .map((relatedBook) => (
              <BookCard key={relatedBook.id} book={relatedBook} />
            ))}
        </div>
      </div>
    </div>
  );
}
