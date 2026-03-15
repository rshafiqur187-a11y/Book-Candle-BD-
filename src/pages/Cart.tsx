import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { Button } from "../components/ui/Button";

export function Cart() {
  const { items, updateQuantity, removeFromCart, totalPrice, totalItems } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 text-center max-w-md">
        <div className="bg-gray-100 dark:bg-gray-800 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
          <ShoppingBag className="h-10 w-10 text-gray-400" />
        </div>
        <h2 className="font-serif text-3xl font-bold mb-4">Your cart is empty</h2>
        <p className="text-gray-500 mb-8">Looks like you haven't added any books to your cart yet.</p>
        <Link to="/store">
          <Button size="lg" className="w-full rounded-full">Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="font-serif text-3xl font-bold mb-8">Shopping Cart ({totalItems})</h1>

      <div className="flex flex-col lg:flex-row gap-12">
        <div className="flex-1 space-y-6">
          {items.map((item) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              key={item.id}
              className="flex gap-4 p-4 rounded-xl border border-border bg-card shadow-sm"
            >
              <img
                src={item.coverImage}
                alt={item.title}
                className="w-24 h-32 object-cover rounded-md shadow-sm"
              />
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div>
                    <Link to={`/book/${item.id}`} className="font-bold text-lg hover:text-brand-orange transition-colors line-clamp-1">
                      {item.title}
                    </Link>
                    <p className="text-sm text-gray-500">{item.author}</p>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors p-2"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
                
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center border border-input rounded-md h-9">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="px-3 text-gray-500 hover:text-brand-orange transition-colors"
                    >
                      -
                    </button>
                    <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-3 text-gray-500 hover:text-brand-orange transition-colors"
                    >
                      +
                    </button>
                  </div>
                  <span className="font-bold text-lg">৳{item.price * item.quantity}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="w-full lg:w-96 shrink-0">
          <div className="rounded-xl border border-border bg-card p-6 shadow-sm sticky top-24">
            <h2 className="font-bold text-xl mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-medium">৳{totalPrice}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Shipping</span>
                <span className="font-medium">Calculated at checkout</span>
              </div>
              <div className="border-t border-border pt-4 flex justify-between items-center">
                <span className="font-bold text-lg">Subtotal</span>
                <span className="font-bold text-2xl text-brand-orange">
                  ৳{totalPrice}
                </span>
              </div>
            </div>

            <Button
              size="lg"
              className="w-full rounded-full gap-2"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout <ArrowRight className="h-4 w-4" />
            </Button>
            
            <p className="text-xs text-center text-gray-500 mt-4">
              Secure checkout powered by Book Candle BD
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
