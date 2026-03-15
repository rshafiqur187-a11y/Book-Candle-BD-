import React, { createContext, useContext, useState, useEffect } from "react";

export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  price: number;
  previousPrice?: number;
  discountPercentage?: number;
  category: string;
  stock: number;
  coverImage: string;
}

export interface OrderItem {
  id: string;
  title: string;
  price: number;
  quantity: number;
  coverImage: string;
}

export interface Order {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  date: string;
  total: number;
  status: 'Pending' | 'Processing' | 'Completed' | 'Cancelled';
  items: OrderItem[];
  paymentMethod: 'cod' | 'bkash';
  transactionId?: string;
  senderNumber?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'customer';
  joined: string;
  orders: number;
  status: 'active' | 'banned';
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  target: string;
  date: string;
}

interface StoreContextType {
  books: Book[];
  orders: Order[];
  users: User[];
  notifications: Notification[];
  addBook: (book: Omit<Book, 'id'>) => void;
  updateBook: (id: string, book: Partial<Book>) => void;
  deleteBook: (id: string) => void;
  addOrder: (order: Omit<Order, 'id' | 'date' | 'status'>) => void;
  updateOrderStatus: (id: string, status: Order['status']) => void;
  updateUserStatus: (id: string, status: User['status']) => void;
  updateUserRole: (id: string, role: User['role']) => void;
  addNotification: (notification: Omit<Notification, 'id' | 'date'>) => void;
}

const defaultNotifications: Notification[] = [
  { id: 'NOT-1', title: 'Welcome to Book Candle BD!', message: 'Enjoy our wide selection of books.', target: 'all', date: new Date(Date.now() - 86400000 * 2).toISOString() },
  { id: 'NOT-2', title: 'System Maintenance Notice', message: 'We will be down for 2 hours.', target: 'all', date: new Date(Date.now() - 86400000 * 7).toISOString() },
];

const defaultUsers: User[] = [
  { id: 'USR-001', name: 'Rahim Uddin', email: 'rahim@example.com', role: 'customer', joined: '2026-01-15', orders: 12, status: 'active' },
  { id: 'USR-002', name: 'Karim Hasan', email: 'karim@example.com', role: 'customer', joined: '2026-02-20', orders: 4, status: 'active' },
  { id: 'USR-003', name: 'Admin User', email: 'admin@bookcandle.bd', role: 'admin', joined: '2025-12-01', orders: 0, status: 'active' },
  { id: 'USR-004', name: 'Spam Account', email: 'spam@example.com', role: 'customer', joined: '2026-03-10', orders: 0, status: 'banned' },
];

const defaultBooks: Book[] = [
  {
    id: "1",
    title: "The Silent Patient",
    author: "Alex Michaelides",
    description: "A shocking psychological thriller of a woman's act of violence against her husband—and of the therapist obsessed with uncovering her motive.",
    price: 450,
    previousPrice: 500,
    discountPercentage: 10,
    category: "Thriller",
    stock: 45,
    coverImage: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "2",
    title: "Atomic Habits",
    author: "James Clear",
    description: "No matter your goals, Atomic Habits offers a proven framework for improving--every day.",
    price: 550,
    category: "Self-Help",
    stock: 120,
    coverImage: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "3",
    title: "1984",
    author: "George Orwell",
    description: "Among the seminal texts of the 20th century, Nineteen Eighty-Four is a rare work that grows more haunting as its futuristic purgatory becomes more real.",
    price: 300,
    previousPrice: 400,
    discountPercentage: 25,
    category: "Fiction",
    stock: 15,
    coverImage: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=800",
  }
];

const defaultOrders: Order[] = [
  {
    id: 'ORD-2026-001',
    customerName: 'Rahim Uddin',
    email: 'rahim@example.com',
    phone: '01711223344',
    address: 'House 12, Road 5, Dhanmondi',
    city: 'inside',
    date: new Date(Date.now() - 86400000 * 2).toISOString(),
    total: 1250,
    status: 'Processing',
    paymentMethod: 'bkash',
    transactionId: '8N7A6B5C4D',
    senderNumber: '01711223344',
    items: [
      { id: '1', title: 'The Silent Patient', price: 450, quantity: 2, coverImage: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=800' },
      { id: '3', title: '1984', price: 300, quantity: 1, coverImage: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=800' }
    ]
  }
];

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [books, setBooks] = useState<Book[]>(() => {
    const saved = localStorage.getItem('store_books');
    return saved ? JSON.parse(saved) : defaultBooks;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('store_orders');
    return saved ? JSON.parse(saved) : defaultOrders;
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('store_users');
    return saved ? JSON.parse(saved) : defaultUsers;
  });

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem('store_notifications');
    return saved ? JSON.parse(saved) : defaultNotifications;
  });

  useEffect(() => {
    localStorage.setItem('store_books', JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    localStorage.setItem('store_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('store_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('store_notifications', JSON.stringify(notifications));
  }, [notifications]);

  const addBook = (bookData: Omit<Book, 'id'>) => {
    const newBook: Book = {
      ...bookData,
      id: Math.random().toString(36).substr(2, 9),
    };
    setBooks(prev => [...prev, newBook]);
  };

  const updateBook = (id: string, bookData: Partial<Book>) => {
    setBooks(prev => prev.map(book => book.id === id ? { ...book, ...bookData } : book));
  };

  const deleteBook = (id: string) => {
    setBooks(prev => prev.filter(book => book.id !== id));
  };

  const addOrder = (orderData: Omit<Order, 'id' | 'date' | 'status'>) => {
    const newOrder: Order = {
      ...orderData,
      id: `ORD-${new Date().getFullYear()}-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`,
      date: new Date().toISOString(),
      status: 'Pending',
    };
    setOrders(prev => [newOrder, ...prev]);
  };

  const updateOrderStatus = (id: string, status: Order['status']) => {
    setOrders(prev => prev.map(order => order.id === id ? { ...order, status } : order));
  };

  const updateUserStatus = (id: string, status: User['status']) => {
    setUsers(prev => prev.map(user => user.id === id ? { ...user, status } : user));
  };

  const updateUserRole = (id: string, role: User['role']) => {
    setUsers(prev => prev.map(user => user.id === id ? { ...user, role } : user));
  };

  const addNotification = (notifData: Omit<Notification, 'id' | 'date'>) => {
    const newNotif: Notification = {
      ...notifData,
      id: `NOT-${Math.random().toString(36).substr(2, 9)}`,
      date: new Date().toISOString(),
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  return (
    <StoreContext.Provider value={{ 
      books, orders, users, notifications, 
      addBook, updateBook, deleteBook, addOrder, 
      updateOrderStatus, updateUserStatus, updateUserRole, addNotification 
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (context === undefined) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return context;
}
