import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Star, TrendingUp, Truck } from "lucide-react";
import { Button } from "../components/ui/Button";
import { BookCard } from "../components/BookCard";
import { books, categories } from "../data/books";

export function Home() {
  const featuredBooks = books.filter((b) => b.isBestSeller).slice(0, 4);
  const newArrivals = books.filter((b) => b.isNew).slice(0, 4);

  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gray-50 dark:bg-gray-900/50 pt-16 pb-24 lg:pt-24 lg:pb-32">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-5 dark:opacity-10" />
        <div className="container relative mx-auto px-4">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-brand-orange/10 px-3 py-1 text-sm font-medium text-brand-orange mb-6">
                <Star className="h-4 w-4 fill-current" />
                <span>Bangladesh's Premier Bookstore</span>
              </div>
              <h1 className="font-serif text-5xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl lg:text-7xl mb-6">
                Discover Your Next <span className="text-brand-orange">Great Read</span>
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed max-w-xl">
                Explore thousands of books across all genres. From timeless classics to the latest bestsellers, Book Candle BD brings the world of literature to your doorstep.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link to="/store">
                  <Button size="lg" className="rounded-full gap-2">
                    Shop Now <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/store?category=Best Sellers">
                  <Button variant="outline" size="lg" className="rounded-full bg-white dark:bg-gray-800">
                    View Best Sellers
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative mx-auto w-full max-w-md lg:max-w-none lg:ml-auto"
            >
              <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
                <img
                  src="https://images.unsplash.com/photo-1495446815901-a7297e633e8d?q=80&w=1000&auto=format&fit=crop"
                  alt="Books collection"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm p-4 rounded-xl shadow-lg">
                    <div className="flex items-center gap-4">
                      <div className="bg-brand-orange p-3 rounded-lg">
                        <BookOpen className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 dark:text-white">10,000+ Books</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Available in store</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Truck, title: "Fast Delivery", desc: "Nationwide delivery in 2-3 days" },
            { icon: Star, title: "Quality Books", desc: "100% original & authentic prints" },
            { icon: TrendingUp, title: "Best Prices", desc: "Competitive pricing & discounts" },
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-4 p-6 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-800"
            >
              <div className="bg-brand-orange/10 p-4 rounded-full text-brand-orange">
                <feature.icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg">{feature.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Books */}
      <section className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="font-serif text-3xl font-bold mb-2">Best Sellers</h2>
            <p className="text-gray-500 dark:text-gray-400">Our most popular books this month</p>
          </div>
          <Link to="/store" className="hidden sm:flex items-center gap-1 text-brand-orange font-medium hover:underline">
            View All <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {featuredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="bg-gray-50 dark:bg-gray-900/50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-3xl font-bold mb-8 text-center">Browse by Category</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {categories.slice(0, 8).map((category, i) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  to={`/store?category=${category}`}
                  className="block px-6 py-3 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm hover:border-brand-orange hover:text-brand-orange transition-colors font-medium"
                >
                  {category}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="font-serif text-3xl font-bold mb-2">New Arrivals</h2>
            <p className="text-gray-500 dark:text-gray-400">Fresh off the press</p>
          </div>
          <Link to="/store" className="hidden sm:flex items-center gap-1 text-brand-orange font-medium hover:underline">
            View All <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {newArrivals.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>

      {/* Promo Banner */}
      <section className="container mx-auto px-4">
        <div className="relative rounded-3xl overflow-hidden bg-brand-orange text-white">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay opacity-20" />
          <div className="relative z-10 p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
            <div className="max-w-xl">
              <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4">Summer Reading Sale!</h2>
              <p className="text-lg text-white/90 mb-8">
                Get up to 40% off on selected fiction and non-fiction titles. Limited time offer.
              </p>
              <Link to="/store">
                <Button size="lg" className="bg-white text-brand-orange hover:bg-gray-100 rounded-full">
                  Shop the Sale
                </Button>
              </Link>
            </div>
            <div className="hidden md:block w-48 h-48 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/20">
              <span className="text-5xl font-bold">-40%</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
